import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type ListImagesResponse = {
  /** The list of image IDs for the requested repository. */
  imageIds?: ImageIdentifier[];
  /**
   * The nextToken value to include in a future ListImages request. When the results of a ListImages
   * request exceed maxResults, this value can be used to retrieve the next page of results. This
   * value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImagesResponseSchema: Schema<ListImagesResponse> = s.object<ListImagesResponse>(
  {
    imageIds: s.optional(s.array(s.lazy(() => imageIdentifierSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
