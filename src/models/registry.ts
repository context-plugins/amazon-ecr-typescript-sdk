import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registryAliasSchema, type RegistryAlias } from "./registry-alias.js";

export type Registry = {
  /**
   * The Amazon Web Services account ID that's associated with the registry. If you do not specify a
   * registry, the default public registry is assumed.
   */
  registryId: string;
  /** The Amazon Resource Name (ARN) of the public registry. */
  registryArn: string;
  /** The URI of a public registry. The URI contains a universal prefix and the registry alias. */
  registryUri: string;
  /**
   * Indicates whether the account is a verified Amazon Web Services Marketplace vendor. If an
   * account is verified, each public repository receives a verified account badge on the Amazon ECR
   * Public Gallery.
   */
  verified: boolean;
  /** An array of objects that represents the aliases for a public registry. */
  aliases: RegistryAlias[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registrySchema: Schema<Registry> = s.object<Registry>(
  {
    registryId: s.string(),
    registryArn: s.string(),
    registryUri: s.string(),
    verified: s.boolean(),
    aliases: s.array(s.lazy(() => registryAliasSchema)),
  },
  { additionalProperties: s.json() },
);
