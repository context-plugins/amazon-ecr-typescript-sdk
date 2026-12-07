import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageReferrerSchema, type ImageReferrer } from "./image-referrer.js";

export type ListImageReferrersResponse = {
  /** The list of artifacts associated with the subject image. */
  referrers?: ImageReferrer[];
  /**
   * The nextToken value to include in a future ListImageReferrers request. When the results of a
   * ListImageReferrers request exceed maxResults, this value can be used to retrieve the next page
   * of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImageReferrersResponseSchema: Schema<ListImageReferrersResponse> =
  s.object<ListImageReferrersResponse>(
    {
      referrers: s.optional(s.array(s.lazy(() => imageReferrerSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
