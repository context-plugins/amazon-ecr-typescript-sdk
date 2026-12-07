import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The encryption type to use. If you use the KMS encryption type, the contents of the repository
 * will be encrypted using server-side encryption with Key Management Service key stored in KMS.
 * When you use KMS to encrypt your data, you can either use the default Amazon Web Services managed
 * KMS key for Amazon ECR, or specify your own KMS key, which you already created. If you use the
 * KMS_DSSE encryption type, the contents of the repository will be encrypted with two layers of
 * encryption using server-side encryption with the KMS Management Service key stored in KMS.
 * Similar to the KMS encryption typ
 */
export const EncryptionType = {
  Aes256: "AES256",
  Kms: "KMS",
  KmsDsse: "KMS_DSSE",
} as const;
export type EncryptionType = (typeof EncryptionType)[keyof typeof EncryptionType] | (string & {});

export const encryptionTypeSchema: EnumSchema<EncryptionType> = s.enumOf<EncryptionType>(EncryptionType);
