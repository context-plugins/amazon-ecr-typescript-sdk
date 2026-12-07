import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import {
  imageScanningConfigurationSchema,
  type ImageScanningConfiguration,
} from "./image-scanning-configuration.js";
import {
  imageTagMutabilityExclusionFilterSchema,
  type ImageTagMutabilityExclusionFilter,
} from "./image-tag-mutability-exclusion-filter.js";
import {
  imageTagMutabilityRepositorySchema,
  type ImageTagMutabilityRepository,
} from "./image-tag-mutability-repository.js";

export type Repository = {
  /**
   * The Amazon Resource Name (ARN) that identifies the repository. The ARN contains the arn:aws:ecr
   * namespace, followed by the region of the repository, Amazon Web Services account ID of the
   * repository owner, and repository name. For example,
   * arn:aws:ecr:region:012345678910:repository/repository-name.
   */
  repositoryArn?: string;
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository.
   */
  registryId?: string;
  /** The name of the repository. */
  repositoryName?: string;
  /**
   * The URI for the repository. You can use this URI for container image push and pull operations.
   */
  repositoryUri?: string;
  /** The date and time, in JavaScript date format, when the repository was created. */
  createdAt?: Date;
  /** The tag mutability setting for the repository. */
  imageTagMutability?: ImageTagMutabilityRepository;
  /**
   * A list of filters that specify which image tags are excluded from the repository's image tag
   * mutability setting.
   */
  imageTagMutabilityExclusionFilters?: ImageTagMutabilityExclusionFilter[];
  imageScanningConfiguration?: ImageScanningConfiguration;
  encryptionConfiguration?: EncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositorySchema: Schema<Repository> = s.object<Repository>(
  {
    repositoryArn: s.optional(s.string()),
    registryId: s.optional(s.string()),
    repositoryName: s.optional(s.string()),
    repositoryUri: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    imageTagMutability: s.optional(s.lazy(() => imageTagMutabilityRepositorySchema)),
    imageTagMutabilityExclusionFilters: s.optional(
      s.array(s.lazy(() => imageTagMutabilityExclusionFilterSchema)),
    ),
    imageScanningConfiguration: s.optional(s.lazy(() => imageScanningConfigurationSchema)),
    encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
