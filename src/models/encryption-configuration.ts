import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionTypeSchema, type EncryptionType } from "./encryption-type.js";

export type EncryptionConfiguration = {
  /**
   * The encryption type to use. If you use the KMS encryption type, the contents of the repository
   * will be encrypted using server-side encryption with Key Management Service key stored in KMS.
   * When you use KMS to encrypt your data, you can either use the default Amazon Web Services
   * managed KMS key for Amazon ECR, or specify your own KMS key, which you already created. If you
   * use the KMS_DSSE encryption type, the contents of the repository will be encrypted with two
   * layers of encryption using server-side encryption with the KMS Management Service key stored in
   * KMS. Similar to the KMS encryption typ
   */
  encryptionType: EncryptionType;
  /**
   * If you use the KMS encryption type, specify the KMS key to use for encryption. The alias, key
   * ID, or full ARN of the KMS key can be specified. The key must exist in the same Region as the
   * repository. If no key is specified, the default Amazon Web Services managed KMS key for Amazon
   * ECR will be used.
   */
  kmsKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationSchema: Schema<EncryptionConfiguration> =
  s.object<EncryptionConfiguration>(
    {
      encryptionType: encryptionTypeSchema,
      kmsKey: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
