import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApiSchema,
  type XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi,
} from "../models/xamz-target-amazon-elastic-container-registry-pull-through-cache-rule-api.js";
import {
  xAmzTargetDeletePullThroughCacheRuleSchema,
  type XAmzTargetDeletePullThroughCacheRule,
} from "../models/xamz-target-delete-pull-through-cache-rule.js";
import {
  xAmzTargetDescribePullThroughCacheRulesSchema,
  type XAmzTargetDescribePullThroughCacheRules,
} from "../models/xamz-target-describe-pull-through-cache-rules.js";
import {
  xAmzTargetUpdatePullThroughCacheRuleSchema,
  type XAmzTargetUpdatePullThroughCacheRule,
} from "../models/xamz-target-update-pull-through-cache-rule.js";
import {
  xAmzTargetValidatePullThroughCacheRuleSchema,
  type XAmzTargetValidatePullThroughCacheRule,
} from "../models/xamz-target-validate-pull-through-cache-rule.js";
import type { Servers } from "../servers.js";

export class PullThroughCacheRuleApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Pull Through Cache Rule
   *
   * @remarks
   * Creates a pull through cache rule. A pull through cache rule provides a way to cache images
   * from an upstream registry source in your Amazon ECR private registry. For more information, see
   * Using pull through cache rules in the Amazon Elastic Container Registry User Guide.
   *
   * @returns Success
   *
   * @throws {@link PullThroughCacheRuleApi.CreatePullThroughCacheRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPullThroughCacheRule(
    request: PullThroughCacheRuleApi.CreatePullThroughCacheRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullThroughCacheRuleApi.CreatePullThroughCacheRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreatePullThroughCacheRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullThroughCacheRuleApi.CreatePullThroughCacheRuleError,
      },
      options,
    );
  }

  /**
   * Delete Pull Through Cache Rule
   *
   * @remarks
   * Deletes a pull through cache rule.
   *
   * @returns Success
   *
   * @throws {@link PullThroughCacheRuleApi.DeletePullThroughCacheRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePullThroughCacheRule(
    request: PullThroughCacheRuleApi.DeletePullThroughCacheRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullThroughCacheRuleApi.DeletePullThroughCacheRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeletePullThroughCacheRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeletePullThroughCacheRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullThroughCacheRuleApi.DeletePullThroughCacheRuleError,
      },
      options,
    );
  }

  /**
   * Describe Pull Through Cache Rules
   *
   * @remarks
   * Returns the pull through cache rules for a registry.
   *
   * @returns Success
   *
   * @throws {@link PullThroughCacheRuleApi.DescribePullThroughCacheRulesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePullThroughCacheRules(
    request: PullThroughCacheRuleApi.DescribePullThroughCacheRulesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullThroughCacheRuleApi.DescribePullThroughCacheRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePullThroughCacheRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribePullThroughCacheRulesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullThroughCacheRuleApi.DescribePullThroughCacheRulesError,
      },
      options,
    );
  }

  /**
   * Update Pull Through Cache Rule
   *
   * @remarks
   * Updates an existing pull through cache rule.
   *
   * @returns Success
   *
   * @throws {@link PullThroughCacheRuleApi.UpdatePullThroughCacheRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePullThroughCacheRule(
    request: PullThroughCacheRuleApi.UpdatePullThroughCacheRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullThroughCacheRuleApi.UpdatePullThroughCacheRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdatePullThroughCacheRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdatePullThroughCacheRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullThroughCacheRuleApi.UpdatePullThroughCacheRuleError,
      },
      options,
    );
  }

  /**
   * Validate Pull Through Cache Rule
   *
   * @remarks
   * Validates an existing pull through cache rule for an upstream registry that requires
   * authentication. This will retrieve the contents of the Amazon Web Services Secrets Manager
   * secret, verify the syntax, and then validate that authentication to the upstream registry is
   * successful.
   *
   * @returns Success
   *
   * @throws {@link PullThroughCacheRuleApi.ValidatePullThroughCacheRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  validatePullThroughCacheRule(
    request: PullThroughCacheRuleApi.ValidatePullThroughCacheRuleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PullThroughCacheRuleApi.ValidatePullThroughCacheRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ValidatePullThroughCacheRule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetValidatePullThroughCacheRuleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PullThroughCacheRuleApi.ValidatePullThroughCacheRuleError,
      },
      options,
    );
  }
}

export namespace PullThroughCacheRuleApi {
  export type CreatePullThroughCacheRuleRequestParams = {
    xAmzTarget: XAmzTargetAmazonElasticContainerRegistryPullThroughCacheRuleApi;
  };

  export class CreatePullThroughCacheRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreatePullThroughCacheRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeletePullThroughCacheRuleRequestParams = {
    xAmzTarget: XAmzTargetDeletePullThroughCacheRule;
  };

  export class DeletePullThroughCacheRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeletePullThroughCacheRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribePullThroughCacheRulesRequestParams = {
    xAmzTarget: XAmzTargetDescribePullThroughCacheRules;
  };

  export class DescribePullThroughCacheRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePullThroughCacheRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePullThroughCacheRuleRequestParams = {
    xAmzTarget: XAmzTargetUpdatePullThroughCacheRule;
  };

  export class UpdatePullThroughCacheRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePullThroughCacheRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ValidatePullThroughCacheRuleRequestParams = {
    xAmzTarget: XAmzTargetValidatePullThroughCacheRule;
  };

  export class ValidatePullThroughCacheRuleError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ValidatePullThroughCacheRuleError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
