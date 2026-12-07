import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApiSchema,
  type XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi,
} from "../models/xamz-target-amazon-elastic-container-registry-repository-policy-api.js";
import {
  xAmzTargetGetRepositoryPolicySchema,
  type XAmzTargetGetRepositoryPolicy,
} from "../models/xamz-target-get-repository-policy.js";
import {
  xAmzTargetSetRepositoryPolicySchema,
  type XAmzTargetSetRepositoryPolicy,
} from "../models/xamz-target-set-repository-policy.js";
import type { Servers } from "../servers.js";

export class RepositoryPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Repository Policy
   *
   * @remarks
   * Deletes the repository policy associated with the specified repository.
   *
   * @returns Success
   *
   * @throws {@link RepositoryPolicy.DeleteRepositoryPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRepositoryPolicy(
    request: RepositoryPolicy.DeleteRepositoryPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryPolicy.DeleteRepositoryPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRepositoryPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryPolicy.DeleteRepositoryPolicyError,
      },
      options,
    );
  }

  /**
   * Get Repository Policy
   *
   * @remarks
   * Retrieves the repository policy for the specified repository.
   *
   * @returns Success
   *
   * @throws {@link RepositoryPolicy.GetRepositoryPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRepositoryPolicy(
    request: RepositoryPolicy.GetRepositoryPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryPolicy.GetRepositoryPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRepositoryPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRepositoryPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryPolicy.GetRepositoryPolicyError,
      },
      options,
    );
  }

  /**
   * Set Repository Policy
   *
   * @remarks
   * Applies a repository policy to the specified repository to control access permissions. For more
   * information, see Amazon ECR Repository policies in the Amazon Elastic Container Registry User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link RepositoryPolicy.SetRepositoryPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setRepositoryPolicy(
    request: RepositoryPolicy.SetRepositoryPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RepositoryPolicy.SetRepositoryPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SetRepositoryPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSetRepositoryPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RepositoryPolicy.SetRepositoryPolicyError,
      },
      options,
    );
  }
}

export namespace RepositoryPolicy {
  export type DeleteRepositoryPolicyRequestParams = {
    xAmzTarget: XAmzTargetAmazonElasticContainerRegistryRepositoryPolicyApi;
  };

  export class DeleteRepositoryPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRepositoryPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetRepositoryPolicyRequestParams = {
    xAmzTarget: XAmzTargetGetRepositoryPolicy;
  };

  export class GetRepositoryPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRepositoryPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SetRepositoryPolicyRequestParams = {
    xAmzTarget: XAmzTargetSetRepositoryPolicy;
  };

  export class SetRepositoryPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetRepositoryPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
