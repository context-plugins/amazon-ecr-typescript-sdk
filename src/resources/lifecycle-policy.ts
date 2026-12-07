import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApiSchema,
  type XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi,
} from "../models/xamz-target-amazon-elastic-container-registry-lifecycle-policy-api.js";
import {
  xAmzTargetGetLifecyclePolicySchema,
  type XAmzTargetGetLifecyclePolicy,
} from "../models/xamz-target-get-lifecycle-policy.js";
import {
  xAmzTargetPutLifecyclePolicySchema,
  type XAmzTargetPutLifecyclePolicy,
} from "../models/xamz-target-put-lifecycle-policy.js";
import type { Servers } from "../servers.js";

export class LifecyclePolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Lifecycle Policy
   *
   * @remarks
   * Deletes the lifecycle policy associated with the specified repository.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicy.DeleteLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLifecyclePolicy(
    request: LifecyclePolicy.DeleteLifecyclePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecyclePolicy.DeleteLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecyclePolicy.DeleteLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Get Lifecycle Policy
   *
   * @remarks
   * Retrieves the lifecycle policy for the specified repository.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicy.GetLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLifecyclePolicy(
    request: LifecyclePolicy.GetLifecyclePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecyclePolicy.GetLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetLifecyclePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecyclePolicy.GetLifecyclePolicyError,
      },
      options,
    );
  }

  /**
   * Put Lifecycle Policy
   *
   * @remarks
   * Creates or updates the lifecycle policy for the specified repository. For more information, see
   * Lifecycle policy template.
   *
   * @returns Success
   *
   * @throws {@link LifecyclePolicy.PutLifecyclePolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putLifecyclePolicy(
    request: LifecyclePolicy.PutLifecyclePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, LifecyclePolicy.PutLifecyclePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutLifecyclePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutLifecyclePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: LifecyclePolicy.PutLifecyclePolicyError,
      },
      options,
    );
  }
}

export namespace LifecyclePolicy {
  export type DeleteLifecyclePolicyRequestParams = {
    xAmzTarget: XAmzTargetAmazonElasticContainerRegistryLifecyclePolicyApi;
  };

  export class DeleteLifecyclePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLifecyclePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetLifecyclePolicyRequestParams = {
    xAmzTarget: XAmzTargetGetLifecyclePolicy;
  };

  export class GetLifecyclePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLifecyclePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutLifecyclePolicyRequestParams = {
    xAmzTarget: XAmzTargetPutLifecyclePolicy;
  };

  export class PutLifecyclePolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutLifecyclePolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
