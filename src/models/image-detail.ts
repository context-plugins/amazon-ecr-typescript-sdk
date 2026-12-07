import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageScanFindingsSummarySchema,
  type ImageScanFindingsSummary,
} from "./image-scan-findings-summary.js";
import { imageScanStatusSchema, type ImageScanStatus } from "./image-scan-status.js";
import { imageStatusImageDetailSchema, type ImageStatusImageDetail } from "./image-status-image-detail.js";

export type ImageDetail = {
  /**
   * The Amazon Web Services account ID associated with the registry to which this image belongs.
   */
  registryId?: string;
  /** The name of the repository to which this image belongs. */
  repositoryName?: string;
  /** The sha256 digest of the image manifest. */
  imageDigest?: string;
  /** The list of tags associated with this image. */
  imageTags?: string[];
  /**
   * The size, in bytes, of the image in the repository. If the image is a manifest list, this will
   * be the max size of all manifests in the list. Starting with Docker version 1.9, the Docker
   * client compresses image layers before pushing them to a V2 Docker registry. The output of the
   * docker images command shows the uncompressed image size. Therefore, Docker might return a
   * larger image than the image shown in the Amazon Web Services Management Console.
   */
  imageSizeInBytes?: number;
  /**
   * The date and time, expressed in standard JavaScript date format, at which the current image was
   * pushed to the repository.
   */
  imagePushedAt?: Date;
  imageScanStatus?: ImageScanStatus;
  imageScanFindingsSummary?: ImageScanFindingsSummary;
  /** The media type of the image manifest. */
  imageManifestMediaType?: string;
  /** The artifact media type of the image. */
  artifactMediaType?: string;
  /**
   * The date and time, expressed in standard JavaScript date format, when Amazon ECR recorded the
   * last image pull. Amazon ECR refreshes the last image pull timestamp at least once every 24
   * hours. For example, if you pull an image once a day then the lastRecordedPullTime timestamp
   * will indicate the exact time that the image was last pulled. However, if you pull an image once
   * an hour, because Amazon ECR refreshes the lastRecordedPullTime timestamp at least once every 24
   * hours, the result may not be the exact time that the image was last pulled.
   */
  lastRecordedPullTime?: Date;
  /** The digest of the subject manifest for images that are referrers. */
  subjectManifestDigest?: string;
  /** The current status of the image. */
  imageStatus?: ImageStatusImageDetail;
  /**
   * The date and time, expressed in standard JavaScript date format, when the image was last
   * transitioned to Amazon ECR archive.
   */
  lastArchivedAt?: Date;
  /**
   * The date and time, expressed in standard JavaScript date format, when the image was last
   * restored from Amazon ECR archive to Amazon ECR standard.
   */
  lastActivatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageDetailSchema: Schema<ImageDetail> = s.object<ImageDetail>(
  {
    registryId: s.optional(s.string()),
    repositoryName: s.optional(s.string()),
    imageDigest: s.optional(s.string()),
    imageTags: s.optional(s.array(s.string())),
    imageSizeInBytes: s.optional(s.int()),
    imagePushedAt: s.optional(s.dateTime()),
    imageScanStatus: s.optional(s.lazy(() => imageScanStatusSchema)),
    imageScanFindingsSummary: s.optional(s.lazy(() => imageScanFindingsSummarySchema)),
    imageManifestMediaType: s.optional(s.string()),
    artifactMediaType: s.optional(s.string()),
    lastRecordedPullTime: s.optional(s.dateTime()),
    subjectManifestDigest: s.optional(s.string()),
    imageStatus: s.optional(s.lazy(() => imageStatusImageDetailSchema)),
    lastArchivedAt: s.optional(s.dateTime()),
    lastActivatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
