import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";
import {
  lifecyclePolicyPreviewFilterSchema,
  type LifecyclePolicyPreviewFilter,
} from "./lifecycle-policy-preview-filter.js";

export type GetLifecyclePolicyPreviewRequest = {
  /**
   * The Amazon Web Services account ID associated with the registry that contains the repository.
   * If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the repository. */
  repositoryName: string;
  /** The list of imageIDs to be included. */
  imageIds?: ImageIdentifier[];
  /**
   * The nextToken value returned from a previous paginated GetLifecyclePolicyPreviewRequest request
   * where maxResults was used and the results exceeded the value of that parameter. Pagination
   * continues from the end of the previous results that returned the nextToken value. This value is
   * null when there are no more results to return. This option cannot be used when you specify
   * images with imageIds.
   */
  nextToken?: string;
  /**
   * The maximum number of repository results returned by GetLifecyclePolicyPreviewRequest in
   * paginated output. When this parameter is used, GetLifecyclePolicyPreviewRequest only returns
   * maxResults results in a single page along with a nextToken response element. The remaining
   * results of the initial request can be seen by sending another GetLifecyclePolicyPreviewRequest
   * request with the returned nextToken value. This value can be between 1 and 100. If this
   * parameter is not used, then GetLifecyclePolicyPreviewRequest returns up to 100 results and a
   * nextToken value, if applicable. This option cannot
   */
  maxResults?: number;
  filter?: LifecyclePolicyPreviewFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLifecyclePolicyPreviewRequestSchema: Schema<GetLifecyclePolicyPreviewRequest> =
  s.object<GetLifecyclePolicyPreviewRequest>(
    {
      registryId: s.optional(s.string()),
      repositoryName: s.string(),
      imageIds: s.optional(s.array(s.lazy(() => imageIdentifierSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filter: s.optional(s.lazy(() => lifecyclePolicyPreviewFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
