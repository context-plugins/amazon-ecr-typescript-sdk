import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appliedForSchema, type AppliedFor } from "./applied-for.js";
import {
  encryptionConfigurationForRepositoryCreationTemplateSchema,
  type EncryptionConfigurationForRepositoryCreationTemplate,
} from "./encryption-configuration-for-repository-creation-template.js";
import {
  imageTagMutabilityExclusionFilterSchema,
  type ImageTagMutabilityExclusionFilter,
} from "./image-tag-mutability-exclusion-filter.js";
import { imageTagMutabilitySchema, type ImageTagMutability } from "./image-tag-mutability.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateRepositoryCreationTemplateRequest = {
  /**
   * The repository namespace prefix to associate with the template. All repositories created using
   * this namespace prefix will have the settings defined in this template applied. For example, a
   * prefix of prod would apply to all repositories beginning with prod/. Similarly, a prefix of
   * prod/team would apply to all repositories beginning with prod/team/. To apply a template to all
   * repositories in your registry that don't have an associated creation template, you can use ROOT
   * as the prefix. There is always an assumed / applied to the end of the prefix. If you specify
   * ecr-public as the prefix, Amazon E
   */
  prefix: string;
  /** A description for the repository creation template. */
  description?: string;
  encryptionConfiguration?: EncryptionConfigurationForRepositoryCreationTemplate;
  /**
   * The metadata to apply to the repository to help you categorize and organize. Each tag consists
   * of a key and an optional value, both of which you define. Tag keys can have a maximum character
   * length of 128 characters, and tag values can have a maximum length of 256 characters.
   */
  resourceTags?: Tag[];
  /**
   * The tag mutability setting for the repository. If this parameter is omitted, the default
   * setting of MUTABLE will be used which will allow image tags to be overwritten. If IMMUTABLE is
   * specified, all image tags within the repository will be immutable which will prevent them from
   * being overwritten.
   */
  imageTagMutability?: ImageTagMutability;
  /**
   * A list of filters that specify which image tags should be excluded from the repository creation
   * template's image tag mutability setting.
   */
  imageTagMutabilityExclusionFilters?: ImageTagMutabilityExclusionFilter[];
  /**
   * The repository policy to apply to repositories created using the template. A repository policy
   * is a permissions policy associated with a repository to control access permissions.
   */
  repositoryPolicy?: string;
  /** The lifecycle policy to use for repositories created using the template. */
  lifecyclePolicy?: string;
  /**
   * A list of enumerable strings representing the Amazon ECR repository creation scenarios that
   * this template will apply towards. The supported scenarios are PULL_THROUGH_CACHE, REPLICATION,
   * and CREATE_ON_PUSH
   */
  appliedFor: AppliedFor[];
  /**
   * The ARN of the role to be assumed by Amazon ECR. This role must be in the same account as the
   * registry that you are configuring. Amazon ECR will assume your supplied role when the
   * customRoleArn is specified. When this field isn't specified, Amazon ECR will use the
   * service-linked role for the repository creation template.
   */
  customRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRepositoryCreationTemplateRequestSchema: Schema<CreateRepositoryCreationTemplateRequest> =
  s.object<CreateRepositoryCreationTemplateRequest>(
    {
      prefix: s.string(),
      description: s.optional(s.string()),
      encryptionConfiguration: s.optional(
        s.lazy(() => encryptionConfigurationForRepositoryCreationTemplateSchema),
      ),
      resourceTags: s.optional(s.array(s.lazy(() => tagSchema))),
      imageTagMutability: s.optional(s.lazy(() => imageTagMutabilitySchema)),
      imageTagMutabilityExclusionFilters: s.optional(
        s.array(s.lazy(() => imageTagMutabilityExclusionFilterSchema)),
      ),
      repositoryPolicy: s.optional(s.string()),
      lifecyclePolicy: s.optional(s.string()),
      appliedFor: s.array(s.lazy(() => appliedForSchema)),
      customRoleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
