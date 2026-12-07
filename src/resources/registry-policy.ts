import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonElasticContainerRegistryRegistryPolicyApiSchema,
  type XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi,
} from "../models/xamz-target-amazon-elastic-container-registry-registry-policy-api.js";
import {
  xAmzTargetGetRegistryPolicySchema,
  type XAmzTargetGetRegistryPolicy,
} from "../models/xamz-target-get-registry-policy.js";
import {
  xAmzTargetPutRegistryPolicySchema,
  type XAmzTargetPutRegistryPolicy,
} from "../models/xamz-target-put-registry-policy.js";
import type { Servers } from "../servers.js";

export class RegistryPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Registry Policy
   *
   * @remarks
   * Deletes the registry permissions policy.
   *
   * @returns Success
   *
   * @throws {@link RegistryPolicy.DeleteRegistryPolicyError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRegistryPolicy(
    request: RegistryPolicy.DeleteRegistryPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, RegistryPolicy.DeleteRegistryPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRegistryPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonElasticContainerRegistryRegistryPolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RegistryPolicy.DeleteRegistryPolicyError,
      },
      options,
    );
  }

  /**
   * Get Registry Policy
   *
   * @remarks
   * Retrieves the permissions policy for a registry.
   *
   * @returns Success
   *
   * @throws {@link RegistryPolicy.GetRegistryPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRegistryPolicy(
    request: RegistryPolicy.GetRegistryPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, RegistryPolicy.GetRegistryPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRegistryPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRegistryPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RegistryPolicy.GetRegistryPolicyError,
      },
      options,
    );
  }

  /**
   * Put Registry Policy
   *
   * @remarks
   * Creates or updates the permissions policy for your registry. A registry policy is used to
   * specify permissions for another Amazon Web Services account and is used when configuring
   * cross-account replication. For more information, see Registry permissions in the Amazon Elastic
   * Container Registry User Guide.
   *
   * @returns Success
   *
   * @throws {@link RegistryPolicy.PutRegistryPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putRegistryPolicy(
    request: RegistryPolicy.PutRegistryPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RegistryPolicy.PutRegistryPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRegistryPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutRegistryPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RegistryPolicy.PutRegistryPolicyError,
      },
      options,
    );
  }
}

export namespace RegistryPolicy {
  export type DeleteRegistryPolicyRequest = {
    xAmzTarget: XAmzTargetAmazonElasticContainerRegistryRegistryPolicyApi;
  };

  export class DeleteRegistryPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRegistryPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetRegistryPolicyRequest = {
    xAmzTarget: XAmzTargetGetRegistryPolicy;
  };

  export class GetRegistryPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRegistryPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutRegistryPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutRegistryPolicy;
  };

  export class PutRegistryPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRegistryPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
