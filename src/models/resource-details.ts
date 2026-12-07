import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsEcrContainerImageDetailsSchema,
  type AwsEcrContainerImageDetails,
} from "./aws-ecr-container-image-details.js";

export type ResourceDetails = {
  awsEcrContainerImage?: AwsEcrContainerImageDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDetailsSchema: Schema<ResourceDetails> = s.object<ResourceDetails>(
  {
    awsEcrContainerImage: s.optional(s.lazy(() => awsEcrContainerImageDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
