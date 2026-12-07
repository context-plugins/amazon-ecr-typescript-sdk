import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonElasticContainerRegistryReplicationBackfillApiSchema,
  type XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi,
} from "../models/xamz-target-amazon-elastic-container-registry-replication-backfill-api.js";
import {
  xAmzTargetStartReplicationBackfillSchema,
  type XAmzTargetStartReplicationBackfill,
} from "../models/xamz-target-start-replication-backfill.js";
import {
  xAmzTargetStopReplicationBackfillSchema,
  type XAmzTargetStopReplicationBackfill,
} from "../models/xamz-target-stop-replication-backfill.js";
import type { Servers } from "../servers.js";

export class ReplicationBackfill {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Replication Backfills
   *
   * @remarks
   * Lists the replication backfills for a registry, including their status and progress.
   * Replication backfills that have reached a terminal status are retained for 90 days after they
   * end, after which they are no longer returned.
   *
   * @returns Success
   *
   * @throws {@link ReplicationBackfill.ListReplicationBackfillsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listReplicationBackfills(
    request: ReplicationBackfill.ListReplicationBackfillsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationBackfill.ListReplicationBackfillsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListReplicationBackfills"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonElasticContainerRegistryReplicationBackfillApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationBackfill.ListReplicationBackfillsError,
      },
      options,
    );
  }

  /**
   * Start Replication Backfill
   *
   * @remarks
   * Starts a replication backfill for a registry. A replication backfill replicates a registry's
   * existing images that match its replication configuration to the specified destination. Use the
   * DescribeReplicationBackfillResults operation to monitor the progress of a replication backfill,
   * and to retrieve its per-image results after it reaches a terminal status. The destination must
   * already be configured in the registry's replication configuration. Only one replication
   * backfill can be in progress for a given destination Region at a time. Starting a replication
   * backfill for a destination Region that already has one in progress fails with a
   * ReplicationBackfillInProgressException. In addition, a registry can have at most 10 replication
   * backfills in progress at once. Starting a replication backfill that would exceed this limit
   * fails with a LimitExceededException.
   *
   * @returns Success
   *
   * @throws {@link ReplicationBackfill.StartReplicationBackfillError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startReplicationBackfill(
    request: ReplicationBackfill.StartReplicationBackfillRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationBackfill.StartReplicationBackfillError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartReplicationBackfill"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartReplicationBackfillSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationBackfill.StartReplicationBackfillError,
      },
      options,
    );
  }

  /**
   * Stop Replication Backfill
   *
   * @remarks
   * Stops an in progress replication backfill for a registry. The backfill to stop is identified by
   * the replicationBackfillId returned by the StartReplicationBackfill operation. Images that have
   * already been replicated are not affected, and replications that are already in progress
   * continue to completion.
   *
   * @returns Success
   *
   * @throws {@link ReplicationBackfill.StopReplicationBackfillError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopReplicationBackfill(
    request: ReplicationBackfill.StopReplicationBackfillRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationBackfill.StopReplicationBackfillError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopReplicationBackfill"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopReplicationBackfillSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationBackfill.StopReplicationBackfillError,
      },
      options,
    );
  }
}

export namespace ReplicationBackfill {
  export type ListReplicationBackfillsRequestParams = {
    xAmzTarget: XAmzTargetAmazonElasticContainerRegistryReplicationBackfillApi;
  };

  export class ListReplicationBackfillsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListReplicationBackfillsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartReplicationBackfillRequestParams = {
    xAmzTarget: XAmzTargetStartReplicationBackfill;
  };

  export class StartReplicationBackfillError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartReplicationBackfillError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StopReplicationBackfillRequestParams = {
    xAmzTarget: XAmzTargetStopReplicationBackfill;
  };

  export class StopReplicationBackfillError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopReplicationBackfillError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
