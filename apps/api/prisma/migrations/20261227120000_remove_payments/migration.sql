-- Selling is retired, so its tables go with it.
DROP TABLE "StudioPassSubscription";
DROP TABLE "SkillsProPurchase";
DROP TABLE "ContentAccessEvent";

-- The operator grant now only controls hosted generation.
ALTER TABLE "User" RENAME COLUMN "studioPassInternalGrant" TO "generationAccess";
