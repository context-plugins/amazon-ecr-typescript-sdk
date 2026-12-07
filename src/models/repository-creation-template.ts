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

export type RepositoryCreationTemplate = {
  /** The repository namespace prefix associated with the repository creation template. */
  prefix?: string;
  /** The description associated with the repository creation template. */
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
   * A list of filters that specify which image tags are excluded from the repository creation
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
   * A list of enumerable Strings representing the repository creation scenarios that this template
   * will apply towards. The supported scenarios are PULL_THROUGH_CACHE, REPLICATION, and
   * CREATE_ON_PUSH
   */
  appliedFor?: AppliedFor[];
  /**
   * The ARN of the role to be assumed by Amazon ECR. Amazon ECR will assume your supplied role when
   * the customRoleArn is specified. When this field isn't specified, Amazon ECR will use the
   * service-linked role for the repository creation template.
   */
  customRoleArn?: string;
  /**
   * The date and time, in JavaScript date format, when the repository creation template was
   * created.
   */
  createdAt?: Date;
  /**
   * The date and time, in JavaScript date format, when the repository creation template was last
   * updated.
   */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryCreationTemplateSchema: Schema<RepositoryCreationTemplate> =
  s.object<RepositoryCreationTemplate>(
    {
      prefix: s.optional(s.string()),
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
      appliedFor: s.optional(s.array(s.lazy(() => appliedForSchema))),
      customRoleArn: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
