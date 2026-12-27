import {
  recordApiAccessEvent,
  requestRoute,
  safelyAuditApiAccess,
  type ApiAccessAudit,
} from "./api-access-audit";
import type { AuthContext } from "./auth";
import { db } from "./db";

export interface GenerationAccessDependencies {
  /** Returns the user's operator-set grant, or null without a mirrored user. */
  readGrant?: (userId: string) => Promise<boolean | null>;
  audit?: ApiAccessAudit;
}

async function readGenerationGrant(userId: string): Promise<boolean | null> {
  const user = await db.user.findFirst({
    where: { id: userId, deletedAt: null },
    select: { generationAccess: true },
  });
  return user ? user.generationAccess : null;
}

/**
 * Hosted generation spends the studio's provider credits, so only accounts an
 * operator has granted access may use it. Everything else fails closed.
 */
export async function requireGenerationAccess(
  auth: AuthContext,
  request: Request,
  dependencies: GenerationAccessDependencies = {},
): Promise<Response | null> {
  const readGrant = dependencies.readGrant ?? readGenerationGrant;
  const audit = dependencies.audit ?? recordApiAccessEvent;
  const event = {
    boundary: "hosted-generation",
    route: requestRoute(request),
    userId: auth.userId,
  } as const;
  let grant: boolean | null;

  try {
    grant = await readGrant(auth.userId);
  } catch {
    await safelyAuditApiAccess(audit, {
      ...event,
      outcome: "unavailable",
      reason: "access-store-error",
    });
    return Response.json({ error: "access check unavailable" }, { status: 503 });
  }

  if (grant) {
    await safelyAuditApiAccess(audit, {
      ...event,
      outcome: "granted",
      reason: "operator-grant",
    });
    return null;
  }

  await safelyAuditApiAccess(audit, {
    ...event,
    outcome: "denied",
    reason: grant === null ? "missing-account" : "no-grant",
  });
  return Response.json({ error: "generation access required" }, { status: 403 });
}
