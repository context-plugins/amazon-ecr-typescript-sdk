import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureCodeSchema, type FailureCode } from "./failure-code.js";
import { imageIdentifierSchema, type ImageIdentifier } from "./image-identifier.js";

export type ImageFailure = {
  imageId?: ImageIdentifier;
  /** The code associated with the failure. */
  failureCode?: FailureCode;
  /** The reason for the failure. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageFailureSchema: Schema<ImageFailure> = s.object<ImageFailure>(
  {
    imageId: s.optional(s.lazy(() => imageIdentifierSchema)),
    failureCode: s.optional(s.lazy(() => failureCodeSchema)),
    failureReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
