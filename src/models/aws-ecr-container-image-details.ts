import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsEcrContainerImageDetails = {
  /** The architecture of the Amazon ECR container image. */
  architecture?: string;
  /** The image author of the Amazon ECR container image. */
  author?: string;
  /** The image hash of the Amazon ECR container image. */
  imageHash?: string;
  /** The image tags attached to the Amazon ECR container image. */
  imageTags?: string[];
  /** The platform of the Amazon ECR container image. */
  platform?: string;
  /** The date and time the Amazon ECR container image was pushed. */
  pushedAt?: Date;
  /** The most recent date and time a cluster was running the image. */
  lastInUseAt?: Date;
  /** The number of Amazon ECS or Amazon EKS clusters currently running the image. */
  inUseCount?: number;
  /** The registry the Amazon ECR container image belongs to. */
  registry?: string;
  /** The name of the repository the Amazon ECR container image resides in. */
  repositoryName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsEcrContainerImageDetailsSchema: Schema<AwsEcrContainerImageDetails> =
  s.object<AwsEcrContainerImageDetails>(
    {
      architecture: s.optional(s.string()),
      author: s.optional(s.string()),
      imageHash: s.optional(s.string()),
      imageTags: s.optional(s.array(s.string())),
      platform: s.optional(s.string()),
      pushedAt: s.optional(s.dateTime()),
      lastInUseAt: s.optional(s.dateTime()),
      inUseCount: s.optional(s.int()),
      registry: s.optional(s.string()),
      repositoryName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
