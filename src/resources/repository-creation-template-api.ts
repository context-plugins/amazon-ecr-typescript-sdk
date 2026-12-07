import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApiSchema,
  type XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi,
} from "../models/xamz-target-amazon-elastic-container-registry-repository-creation-template-api.js";
import {
  xAmzTargetDeleteRepositoryCreationTemplateSchema,
  type XAmzTargetDeleteRepositoryCreationTemplate,
} from "../models/xamz-target-delete-repository-creation-template.js";
import {
  xAmzTargetDescribeRepositoryCreationTemplatesSchema,
  type XAmzTargetDescribeRepositoryCreationTemplates,
} from "../models/xamz-target-describe-repository-creation-templates.js";
import {
  xAmzTargetUpdateRepositoryCreationTemplateSchema,
  type XAmzTargetUpdateRepositoryCreationTemplate,
} from "../models/xamz-target-update-repository-creation-template.js";
import type { Servers } from "../servers.js";

export class RepositoryCreationTemplateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Repository Creation Template
   *
   * @remarks
   * Creates a repository creation template. This template is used to define the settings for
   * repositories created by Amazon ECR on your behalf. For example, repositories created through
   * pull through cache actions. For more information, see Private repository creation templates in
   * the Amazon Elastic Container Registry User Guide.
   *
   * @returns Success
   *
   * @throws {@link RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRepositoryCreationTemplate(
    request: RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRepositoryCreationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryCreationTemplateApi.CreateRepositoryCreationTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Repository Creation Template
   *
   * @remarks
   * Deletes a repository creation template.
   *
   * @returns Success
   *
   * @throws {@link RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRepositoryCreationTemplate(
    request: RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRepositoryCreationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteRepositoryCreationTemplateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryCreationTemplateApi.DeleteRepositoryCreationTemplateError,
      },
      options,
    );
  }

  /**
   * Describe Repository Creation Templates
   *
   * @remarks
   * Returns details about the repository creation templates in a registry. The prefixes request
   * parameter can be used to return the details for a specific repository creation template.
   *
   * @returns Success
   *
   * @throws {@link RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRepositoryCreationTemplates(
    request: RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRepositoryCreationTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRepositoryCreationTemplatesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryCreationTemplateApi.DescribeRepositoryCreationTemplatesError,
      },
      options,
    );
  }

  /**
   * Update Repository Creation Template
   *
   * @remarks
   * Updates an existing repository creation template.
   *
   * @returns Success
   *
   * @throws {@link RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRepositoryCreationTemplate(
    request: RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRepositoryCreationTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateRepositoryCreationTemplateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryCreationTemplateApi.UpdateRepositoryCreationTemplateError,
      },
      options,
    );
  }
}

export namespace RepositoryCreationTemplateApi {
  export type CreateRepositoryCreationTemplateRequestParams = {
    xAmzTarget: XAmzTargetAmazonElasticContainerRegistryRepositoryCreationTemplateApi;
  };

  export class CreateRepositoryCreationTemplateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateRepositoryCreationTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRepositoryCreationTemplateRequestParams = {
    xAmzTarget: XAmzTargetDeleteRepositoryCreationTemplate;
  };

  export class DeleteRepositoryCreationTemplateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRepositoryCreationTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRepositoryCreationTemplatesRequestParams = {
    xAmzTarget: XAmzTargetDescribeRepositoryCreationTemplates;
  };

  export class DescribeRepositoryCreationTemplatesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRepositoryCreationTemplatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRepositoryCreationTemplateRequestParams = {
    xAmzTarget: XAmzTargetUpdateRepositoryCreationTemplate;
  };

  export class UpdateRepositoryCreationTemplateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRepositoryCreationTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
