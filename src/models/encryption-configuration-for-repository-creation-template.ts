import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApiSchema,
  type EncryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApi,
} from "./encryption-type-amazon-elastic-container-registry-repository-creation-template-api.js";

export type EncryptionConfigurationForRepositoryCreationTemplate = {
  /**
   * The encryption type to use. If you use the KMS encryption type, the contents of the repository
   * will be encrypted using server-side encryption with Key Management Service key stored in KMS.
   * When you use KMS to encrypt your data, you can either use the default Amazon Web Services
   * managed KMS key for Amazon ECR, or specify your own KMS key, which you already created. For
   * more information, see Protecting data using server-side encryption with an KMS key stored in
   * Key Management Service (SSE-KMS) in the Amazon Simple Storage Service Console Developer Guide.
   * If you use the AES256 encryption type, Am
   */
  encryptionType: EncryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApi;
  /**
   * If you use the KMS encryption type, specify the KMS key to use for encryption. The full ARN of
   * the KMS key must be specified. The key must exist in the same Region as the repository. If no
   * key is specified, the default Amazon Web Services managed KMS key for Amazon ECR will be used.
   */
  kmsKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationForRepositoryCreationTemplateSchema: Schema<EncryptionConfigurationForRepositoryCreationTemplate> =
  s.object<EncryptionConfigurationForRepositoryCreationTemplate>(
    {
      encryptionType: encryptionTypeAmazonElasticContainerRegistryRepositoryCreationTemplateApiSchema,
      kmsKey: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
