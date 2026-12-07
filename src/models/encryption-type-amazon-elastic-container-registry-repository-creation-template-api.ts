import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The encryption type to use. If you use the KMS encryption type, the contents of the repository
 * will be encrypted using server-side encryption with Key Management Service key stored in KMS.
 * When you use KMS to encrypt your data, you can either use the default Amazon Web Services managed
 * KMS key for Amazon ECR, or specify your own KMS key, which you already created. For more
 * information, see Protecting data using server-side encryption with an KMS key stored in Key
 * Management Service (SSE-KMS) in the Amazon Simple Storage Service Console Developer Guide. If you
 * use the AES256 encryption type, Am
 */
export const EncryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApi = {
  Aes256: "AES256",
  Kms: "KMS",
  KmsDsse: "KMS_DSSE",
} as const;
export type EncryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApi =
  | (typeof EncryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApi)[keyof typeof EncryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApi]
  | (string & {});

export const encryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApiSchema: EnumSchema<EncryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApi> =
  s.enumOf<EncryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApi>(
    EncryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApi,
  );
