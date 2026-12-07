import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApiSchema,
  type XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi,
} from "../models/xamz-target-amazon-elastic-container-registry-pull-time-update-exclusion-api.js";
import {
  xAmzTargetListPullTimeUpdateExclusionsSchema,
  type XAmzTargetListPullTimeUpdateExclusions,
} from "../models/xamz-target-list-pull-time-update-exclusions.js";
import {
  xAmzTargetRegisterPullTimeUpdateExclusionSchema,
  type XAmzTargetRegisterPullTimeUpdateExclusion,
} from "../models/xamz-target-register-pull-time-update-exclusion.js";
import type { Servers } from "../servers.js";

export class PullTimeUpdateExclusion {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Pull Time Update Exclusion
   *
   * @remarks
   * Removes a principal from the pull time update exclusion list for a registry. Once removed,
   * Amazon ECR will resume updating the pull time if the specified principal pulls an image.
   *
   * @returns Success
   *
   * @throws {@link PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deregisterPullTimeUpdateExclusion(
    request: PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterPullTimeUpdateExclusion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullTimeUpdateExclusion.DeregisterPullTimeUpdateExclusionError,
      },
      options,
    );
  }

  /**
   * List Pull Time Update Exclusions
   *
   * @remarks
   * Lists the IAM principals that are excluded from having their image pull times recorded.
   *
   * @returns Success
   *
   * @throws {@link PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPullTimeUpdateExclusions(
    request: PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPullTimeUpdateExclusions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListPullTimeUpdateExclusionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullTimeUpdateExclusion.ListPullTimeUpdateExclusionsError,
      },
      options,
    );
  }

  /**
   * Register Pull Time Update Exclusion
   *
   * @remarks
   * Adds an IAM principal to the pull time update exclusion list for a registry. Amazon ECR will
   * not record the pull time if an excluded principal pulls an image.
   *
   * @returns Success
   *
   * @throws {@link PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  registerPullTimeUpdateExclusion(
    request: PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterPullTimeUpdateExclusion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRegisterPullTimeUpdateExclusionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullTimeUpdateExclusion.RegisterPullTimeUpdateExclusionError,
      },
      options,
    );
  }
}

export namespace PullTimeUpdateExclusion {
  export type DeregisterPullTimeUpdateExclusionRequestParams = {
    xAmzTarget: XAmzTargetAmazonElasticContainerRegistryPullTimeUpdateExclusionApi;
  };

  export class DeregisterPullTimeUpdateExclusionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterPullTimeUpdateExclusionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListPullTimeUpdateExclusionsRequestParams = {
    xAmzTarget: XAmzTargetListPullTimeUpdateExclusions;
  };

  export class ListPullTimeUpdateExclusionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListPullTimeUpdateExclusionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RegisterPullTimeUpdateExclusionRequestParams = {
    xAmzTarget: XAmzTargetRegisterPullTimeUpdateExclusion;
  };

  export class RegisterPullTimeUpdateExclusionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterPullTimeUpdateExclusionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
