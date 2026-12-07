import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the registry alias. */
export const StatusRegistryAlias = {
  Active: "ACTIVE",
  Pending: "PENDING",
  Rejected: "REJECTED",
} as const;
export type StatusRegistryAlias =
  | (typeof StatusRegistryAlias)[keyof typeof StatusRegistryAlias]
  | (string & {});

export const statusRegistryAliasSchema: EnumSchema<StatusRegistryAlias> =
  s.enumOf<StatusRegistryAlias>(StatusRegistryAlias);
