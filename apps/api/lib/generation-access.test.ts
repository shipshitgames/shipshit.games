import { expect, test } from "bun:test";

import type { ApiAccessEventInput } from "./api-access-audit";
import { requireGenerationAccess } from "./generation-access";

const request = new Request("https://api.shipshit.games/v1/assets/generate", {
  method: "POST",
});
const auth = { userId: "user-1" };
const event = {
  boundary: "hosted-generation",
  route: "POST /v1/assets/generate",
  userId: "user-1",
} as const;

async function decide(readGrant: () => Promise<boolean | null>) {
  const events: ApiAccessEventInput[] = [];
  const result = await requireGenerationAccess(auth, request, {
    readGrant,
    audit: async (entry) => {
      events.push(entry);
    },
  });
  return { result, events };
}

test("an operator grant passes the hosted generation boundary", async () => {
  const { result, events } = await decide(async () => true);

  expect(result).toBeNull();
  expect(events).toEqual([
    { ...event, outcome: "granted", reason: "operator-grant" },
  ]);
});

test("accounts without a grant and missing accounts are denied", async () => {
  for (const [grant, reason] of [
    [false, "no-grant"],
    [null, "missing-account"],
  ] as const) {
    const { result, events } = await decide(async () => grant);

    expect(result?.status).toBe(403);
    expect(events).toEqual([{ ...event, outcome: "denied", reason }]);
  }
});

test("access store failures return 503 and stay distinct in the audit trail", async () => {
  const { result, events } = await decide(async () => {
    throw new Error("database unavailable");
  });

  expect(result?.status).toBe(503);
  expect(events).toEqual([
    { ...event, outcome: "unavailable", reason: "access-store-error" },
  ]);
});

test("audit failure never grants denied access or blocks granted access", async () => {
  const audit = async () => {
    throw new Error("audit unavailable");
  };

  const denied = await requireGenerationAccess(auth, request, {
    readGrant: async () => false,
    audit,
  });
  const granted = await requireGenerationAccess(auth, request, {
    readGrant: async () => true,
    audit,
  });

  expect(denied?.status).toBe(403);
  expect(granted).toBeNull();
});
