import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusRegistryAliasSchema, type StatusRegistryAlias } from "./status-registry-alias.js";

export type RegistryAlias = {
  /** The name of the registry alias. */
  name: string;
  /** The status of the registry alias. */
  status: StatusRegistryAlias;
  /**
   * Indicates whether the registry alias is the primary alias for the registry. If true, the alias
   * is the primary registry alias and is displayed in both the repository URL and the image URI
   * used in the docker pull commands on the Amazon ECR Public Gallery. A registry alias that isn't
   * the primary registry alias can be used in the repository URI in a docker pull command.
   */
  primaryRegistryAlias: boolean;
  /**
   * Indicates whether the registry alias is the default alias for the registry. When the first
   * public repository is created, your public registry is assigned a default registry alias.
   */
  defaultRegistryAlias: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryAliasSchema: Schema<RegistryAlias> = s.object<RegistryAlias>(
  {
    name: s.string(),
    status: statusRegistryAliasSchema,
    primaryRegistryAlias: s.boolean(),
    defaultRegistryAlias: s.boolean(),
  },
  { additionalProperties: s.json() },
);
