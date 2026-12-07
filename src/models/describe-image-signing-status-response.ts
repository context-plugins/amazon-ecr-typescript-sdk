import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";
import { imageSigningStatusSchema, type ImageSigningStatus } from "./image-signing-status.js";

export type DescribeImageSigningStatusResponse = {
  /** The name of the repository. */
  repositoryName?: string;
  imageId?: ImageIdentifier;
  /** The Amazon Web Services account ID associated with the registry. */
  registryId?: string;
  /**
   * A list of signing statuses for the specified image. Each status corresponds to a signing
   * profile.
   */
  signingStatuses?: ImageSigningStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImageSigningStatusResponseSchema: Schema<DescribeImageSigningStatusResponse> =
  s.object<DescribeImageSigningStatusResponse>(
    {
      repositoryName: s.optional(s.string()),
      imageId: s.optional(s.lazy(() => imageIdentifierSchema)),
      registryId: s.optional(s.string()),
      signingStatuses: s.optional(s.array(s.lazy(() => imageSigningStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
