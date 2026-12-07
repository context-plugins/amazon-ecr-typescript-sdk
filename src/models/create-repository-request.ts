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
import { imageTagMutabilitySchema, type ImageTagMutability } from "./image-tag-mutability.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateRepositoryRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry to create the repository. If
   * you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /**
   * The name to use for the repository. The repository name may be specified on its own (such as
   * nginx-web-app) or it can be prepended with a namespace to group the repository into a category
   * (such as project-a/nginx-web-app). The repository name must start with a letter and can only
   * contain lowercase letters, numbers, hyphens, underscores, and forward slashes.
   */
  repositoryName: string;
  /**
   * The metadata that you apply to the repository to help you categorize and organize them. Each
   * tag consists of a key and an optional value, both of which you define. Tag keys can have a
   * maximum character length of 128 characters, and tag values can have a maximum length of 256
   * characters.
   */
  tags?: Tag[];
  /**
   * The tag mutability setting for the repository. If this parameter is omitted, the default
   * setting of MUTABLE will be used which will allow image tags to be overwritten. If IMMUTABLE is
   * specified, all image tags within the repository will be immutable which will prevent them from
   * being overwritten.
   */
  imageTagMutability?: ImageTagMutability;
  /**
   * A list of filters that specify which image tags should be excluded from the repository's image
   * tag mutability setting.
   */
  imageTagMutabilityExclusionFilters?: ImageTagMutabilityExclusionFilter[];
  imageScanningConfiguration?: ImageScanningConfiguration;
  encryptionConfiguration?: EncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRepositoryRequestSchema: Schema<CreateRepositoryRequest> =
  s.object<CreateRepositoryRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      imageTagMutability: s.optional(s.lazy(() => imageTagMutabilitySchema)),
      imageTagMutabilityExclusionFilters: s.optional(
        s.array(s.lazy(() => imageTagMutabilityExclusionFilterSchema)),
      ),
      imageScanningConfiguration: s.optional(s.lazy(() => imageScanningConfigurationSchema)),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
