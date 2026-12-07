import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateRepositorySchema,
  type XAmzTargetCreateRepository,
} from "../models/xamz-target-create-repository.js";
import {
  xAmzTargetDeleteRepositorySchema,
  type XAmzTargetDeleteRepository,
} from "../models/xamz-target-delete-repository.js";
import {
  xAmzTargetDescribeRepositoriesSchema,
  type XAmzTargetDescribeRepositories,
} from "../models/xamz-target-describe-repositories.js";
import { xAmzTargetListImagesSchema, type XAmzTargetListImages } from "../models/xamz-target-list-images.js";
import { xAmzTargetPutImageSchema, type XAmzTargetPutImage } from "../models/xamz-target-put-image.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AmazonEcrAmazonElasticContainerRegistryEcrApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Image
   *
   * @remarks
   * Gets detailed information for an image. Images are specified with either an imageTag or
   * imageDigest. When an image is pulled, the BatchGetImage API is called once to retrieve the
   * image manifest.
   *
   * @returns Success
   *
   * @throws {@link AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetImage(
    request: AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchGetImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcrAmazonElasticContainerRegistryEcrApi.BatchGetImageError,
      },
      options,
    );
  }

  /**
   * Create Repository
   *
   * @remarks
   * Creates a repository. For more information, see Amazon ECR repositories in the Amazon Elastic
   * Container Registry User Guide.
   *
   * @returns Success
   *
   * @throws {@link AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRepository(
    request: AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRepository"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateRepositorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcrAmazonElasticContainerRegistryEcrApi.CreateRepositoryError,
      },
      options,
    );
  }

  /**
   * Delete Repository
   *
   * @remarks
   * Deletes a repository. If the repository isn't empty, you must either delete the contents of the
   * repository or use the force option to delete the repository and have Amazon ECR delete all of
   * its contents on your behalf.
   *
   * @returns Success
   *
   * @throws {@link AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRepository(
    request: AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRepository"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteRepositorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcrAmazonElasticContainerRegistryEcrApi.DeleteRepositoryError,
      },
      options,
    );
  }

  /**
   * Describe Repositories
   *
   * @remarks
   * Describes image repositories in a registry.
   *
   * @returns Success
   *
   * @throws {@link AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRepositories(
    request: AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRepositories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeRepositoriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcrAmazonElasticContainerRegistryEcrApi.DescribeRepositoriesError,
      },
      options,
    );
  }

  /**
   * List Images
   *
   * @remarks
   * Lists all the image IDs for the specified repository. You can filter images based on whether or
   * not they are tagged by using the tagStatus filter and specifying either TAGGED, UNTAGGED or
   * ANY. For example, you can filter your results to return only UNTAGGED images and then pipe that
   * result to a BatchDeleteImage operation to delete them. Or, you can filter your results to
   * return only TAGGED images to list all of the tags in your repository.
   *
   * @returns Success
   *
   * @throws {@link AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listImages(
    request: AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListImages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListImagesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcrAmazonElasticContainerRegistryEcrApi.ListImagesError,
      },
      options,
    );
  }

  /**
   * Put Image
   *
   * @remarks
   * Creates or updates the image manifest and tags associated with an image. When an image is
   * pushed and all new image layers have been uploaded, the PutImage API is called once to create
   * or update the image manifest and the tags associated with the image. This operation is used by
   * the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In
   * most cases, you should use the docker CLI to pull, tag, and push images.
   *
   * @returns Success
   *
   * @throws {@link AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putImage(
    request: AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutImage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutImageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AmazonEcrAmazonElasticContainerRegistryEcrApi.PutImageError,
      },
      options,
    );
  }
}

export namespace AmazonEcrAmazonElasticContainerRegistryEcrApi {
  export type BatchGetImageRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class BatchGetImageError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetImageError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateRepositoryRequestParams = {
    xAmzTarget: XAmzTargetCreateRepository;
  };

  export class CreateRepositoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateRepositoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRepositoryRequestParams = {
    xAmzTarget: XAmzTargetDeleteRepository;
  };

  export class DeleteRepositoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRepositoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRepositoriesRequestParams = {
    xAmzTarget: XAmzTargetDescribeRepositories;
  };

  export class DescribeRepositoriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRepositoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListImagesRequestParams = {
    xAmzTarget: XAmzTargetListImages;
  };

  export class ListImagesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListImagesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutImageRequestParams = {
    xAmzTarget: XAmzTargetPutImage;
  };

  export class PutImageError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutImageError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
