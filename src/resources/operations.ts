import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonElasticContainerRegistryOperationsApiSchema,
  type XAmzTargetAmazonElasticContainerRegistryOperationsApi,
} from "../models/xamz-target-amazon-elastic-container-registry-operations-api.js";
import {
  xAmzTargetBatchCheckLayerAvailabilitySchema,
  type XAmzTargetBatchCheckLayerAvailability,
} from "../models/xamz-target-batch-check-layer-availability.js";
import {
  xAmzTargetBatchDeleteImageSchema,
  type XAmzTargetBatchDeleteImage,
} from "../models/xamz-target-batch-delete-image.js";
import {
  xAmzTargetBatchGetRepositoryScanningConfigurationSchema,
  type XAmzTargetBatchGetRepositoryScanningConfiguration,
} from "../models/xamz-target-batch-get-repository-scanning-configuration.js";
import {
  xAmzTargetDescribeImageReplicationStatusSchema,
  type XAmzTargetDescribeImageReplicationStatus,
} from "../models/xamz-target-describe-image-replication-status.js";
import {
  xAmzTargetDescribeImageScanFindingsSchema,
  type XAmzTargetDescribeImageScanFindings,
} from "../models/xamz-target-describe-image-scan-findings.js";
import {
  xAmzTargetDescribeImageSigningStatusSchema,
  type XAmzTargetDescribeImageSigningStatus,
} from "../models/xamz-target-describe-image-signing-status.js";
import {
  xAmzTargetDescribeImageTagsSchema,
  type XAmzTargetDescribeImageTags,
} from "../models/xamz-target-describe-image-tags.js";
import {
  xAmzTargetDescribeImagesSchema,
  type XAmzTargetDescribeImages,
} from "../models/xamz-target-describe-images.js";
import {
  xAmzTargetDescribeRegistriesSchema,
  type XAmzTargetDescribeRegistries,
} from "../models/xamz-target-describe-registries.js";
import {
  xAmzTargetDescribeRegistrySchema,
  type XAmzTargetDescribeRegistry,
} from "../models/xamz-target-describe-registry.js";
import {
  xAmzTargetDescribeReplicationBackfillResultsSchema,
  type XAmzTargetDescribeReplicationBackfillResults,
} from "../models/xamz-target-describe-replication-backfill-results.js";
import {
  xAmzTargetGetAccountSettingSchema,
  type XAmzTargetGetAccountSetting,
} from "../models/xamz-target-get-account-setting.js";
import {
  xAmzTargetGetAuthorizationTokenSchema,
  type XAmzTargetGetAuthorizationToken,
} from "../models/xamz-target-get-authorization-token.js";
import {
  xAmzTargetGetDownloadUrlForLayerSchema,
  type XAmzTargetGetDownloadUrlForLayer,
} from "../models/xamz-target-get-download-url-for-layer.js";
import {
  xAmzTargetGetLifecyclePolicyPreviewSchema,
  type XAmzTargetGetLifecyclePolicyPreview,
} from "../models/xamz-target-get-lifecycle-policy-preview.js";
import {
  xAmzTargetGetRegistryCatalogDataSchema,
  type XAmzTargetGetRegistryCatalogData,
} from "../models/xamz-target-get-registry-catalog-data.js";
import {
  xAmzTargetGetRegistryScanningConfigurationSchema,
  type XAmzTargetGetRegistryScanningConfiguration,
} from "../models/xamz-target-get-registry-scanning-configuration.js";
import {
  xAmzTargetGetRepositoryCatalogDataSchema,
  type XAmzTargetGetRepositoryCatalogData,
} from "../models/xamz-target-get-repository-catalog-data.js";
import {
  xAmzTargetInitiateLayerUploadSchema,
  type XAmzTargetInitiateLayerUpload,
} from "../models/xamz-target-initiate-layer-upload.js";
import {
  xAmzTargetListImageReferrersSchema,
  type XAmzTargetListImageReferrers,
} from "../models/xamz-target-list-image-referrers.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetPutAccountSettingSchema,
  type XAmzTargetPutAccountSetting,
} from "../models/xamz-target-put-account-setting.js";
import {
  xAmzTargetPutImageScanningConfigurationSchema,
  type XAmzTargetPutImageScanningConfiguration,
} from "../models/xamz-target-put-image-scanning-configuration.js";
import {
  xAmzTargetPutImageTagMutabilitySchema,
  type XAmzTargetPutImageTagMutability,
} from "../models/xamz-target-put-image-tag-mutability.js";
import {
  xAmzTargetPutRegistryCatalogDataSchema,
  type XAmzTargetPutRegistryCatalogData,
} from "../models/xamz-target-put-registry-catalog-data.js";
import {
  xAmzTargetPutRegistryScanningConfigurationSchema,
  type XAmzTargetPutRegistryScanningConfiguration,
} from "../models/xamz-target-put-registry-scanning-configuration.js";
import {
  xAmzTargetPutReplicationConfigurationSchema,
  type XAmzTargetPutReplicationConfiguration,
} from "../models/xamz-target-put-replication-configuration.js";
import {
  xAmzTargetPutRepositoryCatalogDataSchema,
  type XAmzTargetPutRepositoryCatalogData,
} from "../models/xamz-target-put-repository-catalog-data.js";
import {
  xAmzTargetStartImageScanSchema,
  type XAmzTargetStartImageScan,
} from "../models/xamz-target-start-image-scan.js";
import {
  xAmzTargetStartLifecyclePolicyPreviewSchema,
  type XAmzTargetStartLifecyclePolicyPreview,
} from "../models/xamz-target-start-lifecycle-policy-preview.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateImageStorageClassSchema,
  type XAmzTargetUpdateImageStorageClass,
} from "../models/xamz-target-update-image-storage-class.js";
import {
  xAmzTargetUploadLayerPartSchema,
  type XAmzTargetUploadLayerPart,
} from "../models/xamz-target-upload-layer-part.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Check Layer Availability
   *
   * @remarks
   * Checks the availability of one or more image layers in a repository. When an image is pushed to
   * a repository, each image layer is checked to verify if it has been uploaded before. If it has
   * been uploaded, then the image layer is skipped. This operation is used by the Amazon ECR proxy
   * and is not generally used by customers for pulling and pushing images. In most cases, you
   * should use the docker CLI to pull, tag, and push images.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchCheckLayerAvailabilityError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchCheckLayerAvailability(
    request: Operations.BatchCheckLayerAvailabilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.BatchCheckLayerAvailabilityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchCheckLayerAvailability"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchCheckLayerAvailabilitySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.BatchCheckLayerAvailabilityError,
      },
      options,
    );
  }

  /**
   * Batch Delete Image
   *
   * @remarks
   * Deletes a list of specified images within a repository. Images are specified with either an
   * imageTag or imageDigest. You can remove a tag from an image by specifying the image's tag in
   * your request. When you remove the last tag from an image, the image is deleted from your
   * repository. You can completely delete an image (and all of its tags) by specifying the image's
   * digest in your request.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchDeleteImageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchDeleteImage(
    request: Operations.BatchDeleteImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.BatchDeleteImageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchDeleteImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchDeleteImageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.BatchDeleteImageError,
      },
      options,
    );
  }

  /**
   * Batch Get Repository Scanning Configuration
   *
   * @remarks
   * Gets the scanning configuration for one or more repositories.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetRepositoryScanningConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetRepositoryScanningConfiguration(
    request: Operations.BatchGetRepositoryScanningConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.BatchGetRepositoryScanningConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetRepositoryScanningConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchGetRepositoryScanningConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.BatchGetRepositoryScanningConfigurationError,
      },
      options,
    );
  }

  /**
   * Complete Layer Upload
   *
   * @remarks
   * Informs Amazon ECR that the image layer upload has completed for a specified registry,
   * repository name, and upload ID. You can optionally provide a sha256 digest of the image layer
   * for data validation purposes. When an image is pushed, the CompleteLayerUpload API is called
   * once per each new image layer to verify that the upload has completed. This operation is used
   * by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images.
   * In most cases, you should use the docker CLI to pull, tag, and push images.
   *
   * @returns Success
   *
   * @throws {@link Operations.CompleteLayerUploadError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  completeLayerUpload(
    request: Operations.CompleteLayerUploadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CompleteLayerUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CompleteLayerUpload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonElasticContainerRegistryOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CompleteLayerUploadError,
      },
      options,
    );
  }

  /**
   * Describe Image Replication Status
   *
   * @remarks
   * Returns the replication status for a specified image.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeImageReplicationStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImageReplicationStatus(
    request: Operations.DescribeImageReplicationStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeImageReplicationStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeImageReplicationStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeImageReplicationStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeImageReplicationStatusError,
      },
      options,
    );
  }

  /**
   * Describe Image Scan Findings
   *
   * @remarks
   * Returns the scan findings for the specified image.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeImageScanFindingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImageScanFindings(
    request: Operations.DescribeImageScanFindingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeImageScanFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeImageScanFindings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeImageScanFindingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeImageScanFindingsError,
      },
      options,
    );
  }

  /**
   * Describe Image Signing Status
   *
   * @remarks
   * Returns the signing status for a specified image. If the image matched signing rules that
   * reference different signing profiles, a status is returned for each profile. For more
   * information, see Managed signing in the Amazon Elastic Container Registry User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeImageSigningStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImageSigningStatus(
    request: Operations.DescribeImageSigningStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeImageSigningStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeImageSigningStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeImageSigningStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeImageSigningStatusError,
      },
      options,
    );
  }

  /**
   * Describe Image Tags
   *
   * @remarks
   * Returns the image tag details for a repository in a public registry.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeImageTagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImageTags(
    request: Operations.DescribeImageTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeImageTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeImageTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeImageTagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeImageTagsError,
      },
      options,
    );
  }

  /**
   * Describe Images
   *
   * @remarks
   * Returns metadata about the images in a repository. Starting with Docker version 1.9, the Docker
   * client compresses image layers before pushing them to a V2 Docker registry. The output of the
   * docker images command shows the uncompressed image size. Therefore, Docker might return a
   * larger image than the image shown in the Amazon Web Services Management Console. The new
   * version of Amazon ECR Basic Scanning doesn't use the ImageDetail$imageScanFindingsSummary and
   * ImageDetail$imageScanStatus attributes from the API response to return scan results. Use the
   * DescribeImageScanFindings API instead. For more information about Amazon Web Services native
   * basic scanning, see Scan images for software vulnerabilities in Amazon ECR.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeImagesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeImages(
    request: Operations.DescribeImagesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeImagesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeImages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeImagesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeImagesError,
      },
      options,
    );
  }

  /**
   * Describe Registries
   *
   * @remarks
   * Returns details for a public registry.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeRegistriesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRegistries(
    request: Operations.DescribeRegistriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeRegistriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#DescribeRegistries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeRegistriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeRegistriesError,
      },
      options,
    );
  }

  /**
   * Describe Registry
   *
   * @remarks
   * Describes the settings for a registry. The replication configuration for a repository can be
   * created or updated with the PutReplicationConfiguration API action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeRegistryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRegistry(
    request: Operations.DescribeRegistryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeRegistryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRegistry"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeRegistrySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeRegistryError,
      },
      options,
    );
  }

  /**
   * Describe Replication Backfill Results
   *
   * @remarks
   * Returns the status, progress, and per-image results for a replication backfill. The backfill to
   * describe is identified by the replicationBackfillId returned by the StartReplicationBackfill
   * operation. The per-image results are available only after the replication backfill reaches a
   * terminal status.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeReplicationBackfillResultsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationBackfillResults(
    request: Operations.DescribeReplicationBackfillResultsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeReplicationBackfillResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationBackfillResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationBackfillResultsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeReplicationBackfillResultsError,
      },
      options,
    );
  }

  /**
   * Get Account Setting
   *
   * @remarks
   * Retrieves the account setting value for the specified setting name.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccountSettingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAccountSetting(
    request: Operations.GetAccountSettingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAccountSettingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAccountSetting"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAccountSettingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAccountSettingError,
      },
      options,
    );
  }

  /**
   * Get Authorization Token
   *
   * @remarks
   * Retrieves an authorization token. An authorization token represents your IAM authentication
   * credentials and can be used to access any Amazon ECR registry that your IAM principal has
   * access to. The authorization token is valid for 12 hours. The authorizationToken returned is a
   * base64 encoded string that can be decoded and used in a docker login command to authenticate to
   * a registry. The CLI offers an get-login-password command that simplifies the login process. For
   * more information, see Registry authentication in the Amazon Elastic Container Registry User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAuthorizationTokenError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuthorizationToken(
    request: Operations.GetAuthorizationTokenRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAuthorizationTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAuthorizationToken"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAuthorizationTokenSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAuthorizationTokenError,
      },
      options,
    );
  }

  /**
   * Get Download Url For Layer
   *
   * @remarks
   * Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only
   * get URLs for image layers that are referenced in an image. When an image is pulled, the
   * GetDownloadUrlForLayer API is called once per image layer that is not already cached. This
   * operation is used by the Amazon ECR proxy and is not generally used by customers for pulling
   * and pushing images. In most cases, you should use the docker CLI to pull, tag, and push images.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetDownloadUrlForLayerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDownloadUrlForLayer(
    request: Operations.GetDownloadUrlForLayerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetDownloadUrlForLayerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDownloadUrlForLayer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDownloadUrlForLayerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetDownloadUrlForLayerError,
      },
      options,
    );
  }

  /**
   * Get Lifecycle Policy Preview
   *
   * @remarks
   * Retrieves the results of the lifecycle policy preview request for the specified repository.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetLifecyclePolicyPreviewError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLifecyclePolicyPreview(
    request: Operations.GetLifecyclePolicyPreviewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetLifecyclePolicyPreviewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLifecyclePolicyPreview"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetLifecyclePolicyPreviewSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetLifecyclePolicyPreviewError,
      },
      options,
    );
  }

  /**
   * Get Registry Catalog Data
   *
   * @remarks
   * Retrieves catalog metadata for a public registry.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRegistryCatalogDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRegistryCatalogData(
    request: Operations.GetRegistryCatalogDataRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetRegistryCatalogDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetRegistryCatalogData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRegistryCatalogDataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetRegistryCatalogDataError,
      },
      options,
    );
  }

  /**
   * Get Registry Scanning Configuration
   *
   * @remarks
   * Retrieves the scanning configuration for a registry.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRegistryScanningConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRegistryScanningConfiguration(
    request: Operations.GetRegistryScanningConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetRegistryScanningConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRegistryScanningConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRegistryScanningConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetRegistryScanningConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Repository Catalog Data
   *
   * @remarks
   * Retrieve catalog metadata for a repository in a public registry. This metadata is displayed
   * publicly in the Amazon ECR Public Gallery.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRepositoryCatalogDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRepositoryCatalogData(
    request: Operations.GetRepositoryCatalogDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetRepositoryCatalogDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#GetRepositoryCatalogData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRepositoryCatalogDataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetRepositoryCatalogDataError,
      },
      options,
    );
  }

  /**
   * Initiate Layer Upload
   *
   * @remarks
   * Notifies Amazon ECR that you intend to upload an image layer. When an image is pushed, the
   * InitiateLayerUpload API is called once per image layer that has not already been uploaded.
   * Whether or not an image layer has been uploaded is determined by the
   * BatchCheckLayerAvailability API action. This operation is used by the Amazon ECR proxy and is
   * not generally used by customers for pulling and pushing images. In most cases, you should use
   * the docker CLI to pull, tag, and push images.
   *
   * @returns Success
   *
   * @throws {@link Operations.InitiateLayerUploadError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  initiateLayerUpload(
    request: Operations.InitiateLayerUploadRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.InitiateLayerUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#InitiateLayerUpload"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetInitiateLayerUploadSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.InitiateLayerUploadError,
      },
      options,
    );
  }

  /**
   * List Image Referrers
   *
   * @remarks
   * Lists the artifacts associated with a specified subject image. The IAM principal invoking this
   * operation must have the ecr:BatchGetImage permission.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListImageReferrersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listImageReferrers(
    request: Operations.ListImageReferrersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListImageReferrersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListImageReferrers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListImageReferrersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListImageReferrersError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * List the tags for an Amazon ECR resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: Operations.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Put Account Setting
   *
   * @remarks
   * Allows you to change the basic scan type version or registry policy scope.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutAccountSettingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccountSetting(
    request: Operations.PutAccountSettingRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutAccountSettingError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutAccountSetting"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutAccountSettingSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutAccountSettingError,
      },
      options,
    );
  }

  /**
   * Put Image Scanning Configuration
   *
   * @remarks
   * The PutImageScanningConfiguration API is being deprecated, in favor of specifying the image
   * scanning configuration at the registry level. For more information, see
   * PutRegistryScanningConfiguration. Updates the image scanning configuration for the specified
   * repository.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutImageScanningConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putImageScanningConfiguration(
    request: Operations.PutImageScanningConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutImageScanningConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutImageScanningConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutImageScanningConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutImageScanningConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Image Tag Mutability
   *
   * @remarks
   * Updates the image tag mutability settings for the specified repository. For more information,
   * see Image tag mutability in the Amazon Elastic Container Registry User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutImageTagMutabilityError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putImageTagMutability(
    request: Operations.PutImageTagMutabilityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutImageTagMutabilityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutImageTagMutability"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutImageTagMutabilitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutImageTagMutabilityError,
      },
      options,
    );
  }

  /**
   * Put Registry Catalog Data
   *
   * @remarks
   * Create or update the catalog data for a public registry.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutRegistryCatalogDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRegistryCatalogData(
    request: Operations.PutRegistryCatalogDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutRegistryCatalogDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#PutRegistryCatalogData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutRegistryCatalogDataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutRegistryCatalogDataError,
      },
      options,
    );
  }

  /**
   * Put Registry Scanning Configuration
   *
   * @remarks
   * Creates or updates the scanning configuration for your private registry.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutRegistryScanningConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRegistryScanningConfiguration(
    request: Operations.PutRegistryScanningConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutRegistryScanningConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRegistryScanningConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutRegistryScanningConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutRegistryScanningConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Replication Configuration
   *
   * @remarks
   * Creates or updates the replication configuration for a registry. The existing replication
   * configuration for a repository can be retrieved with the DescribeRegistry API action. The first
   * time the PutReplicationConfiguration API is called, a service-linked IAM role is created in
   * your account for the replication process. For more information, see Using service-linked roles
   * for Amazon ECR in the Amazon Elastic Container Registry User Guide. For more information on the
   * custom role for replication, see Creating an IAM role for replication. When configuring
   * cross-account replication, the destination account must grant the source account permission to
   * replicate. This permission is controlled using a registry permissions policy. For more
   * information, see PutRegistryPolicy.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutReplicationConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putReplicationConfiguration(
    request: Operations.PutReplicationConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutReplicationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutReplicationConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutReplicationConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutReplicationConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Repository Catalog Data
   *
   * @remarks
   * Creates or updates the catalog data for a repository in a public registry.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutRepositoryCatalogDataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRepositoryCatalogData(
    request: Operations.PutRepositoryCatalogDataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutRepositoryCatalogDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/#PutRepositoryCatalogData"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutRepositoryCatalogDataSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutRepositoryCatalogDataError,
      },
      options,
    );
  }

  /**
   * Start Image Scan
   *
   * @remarks
   * Starts a basic image vulnerability scan. A basic image scan can only be started once per 24
   * hours on an individual image. This limit includes if an image was scanned on initial push. You
   * can start up to 100,000 basic scans per 24 hours. This limit includes both scans on initial
   * push and scans initiated by the StartImageScan API. For more information, see Basic scanning in
   * the Amazon Elastic Container Registry User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartImageScanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startImageScan(
    request: Operations.StartImageScanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartImageScanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartImageScan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartImageScanSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartImageScanError,
      },
      options,
    );
  }

  /**
   * Start Lifecycle Policy Preview
   *
   * @remarks
   * Starts a preview of a lifecycle policy for the specified repository. This allows you to see the
   * results before associating the lifecycle policy with the repository.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartLifecyclePolicyPreviewError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startLifecyclePolicyPreview(
    request: Operations.StartLifecyclePolicyPreviewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartLifecyclePolicyPreviewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartLifecyclePolicyPreview"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartLifecyclePolicyPreviewSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartLifecyclePolicyPreviewError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not
   * changed if they are not specified in the request parameters.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Deletes specified tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Update Image Storage Class
   *
   * @remarks
   * Transitions an image between storage classes. You can transition images from Amazon ECR
   * standard storage class to Amazon ECR archival storage class for long-term storage, or restore
   * archived images back to Amazon ECR standard.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateImageStorageClassError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateImageStorageClass(
    request: Operations.UpdateImageStorageClassRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateImageStorageClassError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateImageStorageClass"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateImageStorageClassSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateImageStorageClassError,
      },
      options,
    );
  }

  /**
   * Upload Layer Part
   *
   * @remarks
   * Uploads an image layer part to Amazon ECR. When an image is pushed, each new image layer is
   * uploaded in parts. The maximum size of each image layer part can be 20971520 bytes (or about
   * 20MB). The UploadLayerPart API is called once per each new image layer part. This operation is
   * used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing
   * images. In most cases, you should use the docker CLI to pull, tag, and push images.
   *
   * @returns Success
   *
   * @throws {@link Operations.UploadLayerPartError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  uploadLayerPart(
    request: Operations.UploadLayerPartRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UploadLayerPartError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UploadLayerPart"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUploadLayerPartSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UploadLayerPartError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type BatchCheckLayerAvailabilityRequestParams = {
    xAmzTarget: XAmzTargetBatchCheckLayerAvailability;
  };

  export class BatchCheckLayerAvailabilityError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchCheckLayerAvailabilityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchDeleteImageRequestParams = {
    xAmzTarget: XAmzTargetBatchDeleteImage;
  };

  export class BatchDeleteImageError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteImageError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type BatchGetRepositoryScanningConfigurationRequestParams = {
    xAmzTarget: XAmzTargetBatchGetRepositoryScanningConfiguration;
  };

  export class BatchGetRepositoryScanningConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetRepositoryScanningConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompleteLayerUploadRequestParams = {
    xAmzTarget: XAmzTargetAmazonElasticContainerRegistryOperationsApi;
  };

  export class CompleteLayerUploadError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CompleteLayerUploadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeImageReplicationStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeImageReplicationStatus;
  };

  export class DescribeImageReplicationStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeImageReplicationStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeImageScanFindingsRequestParams = {
    xAmzTarget: XAmzTargetDescribeImageScanFindings;
  };

  export class DescribeImageScanFindingsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeImageScanFindingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeImageSigningStatusRequestParams = {
    xAmzTarget: XAmzTargetDescribeImageSigningStatus;
  };

  export class DescribeImageSigningStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeImageSigningStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeImageTagsRequestParams = {
    xAmzTarget: XAmzTargetDescribeImageTags;
  };

  export class DescribeImageTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeImageTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeImagesRequestParams = {
    xAmzTarget: XAmzTargetDescribeImages;
  };

  export class DescribeImagesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeImagesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRegistriesRequestParams = {
    xAmzTarget: XAmzTargetDescribeRegistries;
  };

  export class DescribeRegistriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRegistriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRegistryRequest = {
    xAmzTarget: XAmzTargetDescribeRegistry;
  };

  export class DescribeRegistryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRegistryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationBackfillResultsRequestParams = {
    xAmzTarget: XAmzTargetDescribeReplicationBackfillResults;
  };

  export class DescribeReplicationBackfillResultsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationBackfillResultsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetAccountSettingRequestParams = {
    xAmzTarget: XAmzTargetGetAccountSetting;
  };

  export class GetAccountSettingError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountSettingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetAuthorizationTokenRequestParams = {
    xAmzTarget: XAmzTargetGetAuthorizationToken;
  };

  export class GetAuthorizationTokenError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAuthorizationTokenError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDownloadUrlForLayerRequestParams = {
    xAmzTarget: XAmzTargetGetDownloadUrlForLayer;
  };

  export class GetDownloadUrlForLayerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDownloadUrlForLayerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLifecyclePolicyPreviewRequestParams = {
    xAmzTarget: XAmzTargetGetLifecyclePolicyPreview;
  };

  export class GetLifecyclePolicyPreviewError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLifecyclePolicyPreviewError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetRegistryCatalogDataRequest = {
    xAmzTarget: XAmzTargetGetRegistryCatalogData;
  };

  export class GetRegistryCatalogDataError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRegistryCatalogDataError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRegistryScanningConfigurationRequest = {
    xAmzTarget: XAmzTargetGetRegistryScanningConfiguration;
  };

  export class GetRegistryScanningConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRegistryScanningConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetRepositoryCatalogDataRequestParams = {
    xAmzTarget: XAmzTargetGetRepositoryCatalogData;
  };

  export class GetRepositoryCatalogDataError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRepositoryCatalogDataError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type InitiateLayerUploadRequestParams = {
    xAmzTarget: XAmzTargetInitiateLayerUpload;
  };

  export class InitiateLayerUploadError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<InitiateLayerUploadError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListImageReferrersRequestParams = {
    xAmzTarget: XAmzTargetListImageReferrers;
  };

  export class ListImageReferrersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListImageReferrersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutAccountSettingRequestParams = {
    xAmzTarget: XAmzTargetPutAccountSetting;
  };

  export class PutAccountSettingError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutAccountSettingError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutImageScanningConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutImageScanningConfiguration;
  };

  export class PutImageScanningConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutImageScanningConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutImageTagMutabilityRequestParams = {
    xAmzTarget: XAmzTargetPutImageTagMutability;
  };

  export class PutImageTagMutabilityError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutImageTagMutabilityError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutRegistryCatalogDataRequestParams = {
    xAmzTarget: XAmzTargetPutRegistryCatalogData;
  };

  export class PutRegistryCatalogDataError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRegistryCatalogDataError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutRegistryScanningConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutRegistryScanningConfiguration;
  };

  export class PutRegistryScanningConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRegistryScanningConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutReplicationConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutReplicationConfiguration;
  };

  export class PutReplicationConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutReplicationConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutRepositoryCatalogDataRequestParams = {
    xAmzTarget: XAmzTargetPutRepositoryCatalogData;
  };

  export class PutRepositoryCatalogDataError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRepositoryCatalogDataError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartImageScanRequestParams = {
    xAmzTarget: XAmzTargetStartImageScan;
  };

  export class StartImageScanError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartImageScanError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartLifecyclePolicyPreviewRequestParams = {
    xAmzTarget: XAmzTargetStartLifecyclePolicyPreview;
  };

  export class StartLifecyclePolicyPreviewError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartLifecyclePolicyPreviewError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceRequestParams = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateImageStorageClassRequestParams = {
    xAmzTarget: XAmzTargetUpdateImageStorageClass;
  };

  export class UpdateImageStorageClassError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateImageStorageClassError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UploadLayerPartRequestParams = {
    xAmzTarget: XAmzTargetUploadLayerPart;
  };

  export class UploadLayerPartError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UploadLayerPartError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
