import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AppliedFor = {
  Replication: "REPLICATION",
  PullThroughCache: "PULL_THROUGH_CACHE",
  CreateOnPush: "CREATE_ON_PUSH",
} as const;
export type AppliedFor = (typeof AppliedFor)[keyof typeof AppliedFor] | (string & {});

export const appliedForSchema: EnumSchema<AppliedFor> = s.enumOf<AppliedFor>(AppliedFor);
