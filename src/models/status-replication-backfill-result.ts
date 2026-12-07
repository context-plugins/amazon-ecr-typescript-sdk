import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The replication status of the image. */
export const StatusReplicationBackfillResult = {
  Complete: "COMPLETE",
  Failed: "FAILED",
} as const;
export type StatusReplicationBackfillResult =
  | (typeof StatusReplicationBackfillResult)[keyof typeof StatusReplicationBackfillResult]
  | (string & {});

export const statusReplicationBackfillResultSchema: EnumSchema<StatusReplicationBackfillResult> =
  s.enumOf<StatusReplicationBackfillResult>(StatusReplicationBackfillResult);
