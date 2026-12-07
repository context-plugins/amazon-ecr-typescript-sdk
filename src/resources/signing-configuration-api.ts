import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonElasticContainerRegistrySigningConfigurationApiSchema,
  type XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi,
} from "../models/xamz-target-amazon-elastic-container-registry-signing-configuration-api.js";
import {
  xAmzTargetGetSigningConfigurationSchema,
  type XAmzTargetGetSigningConfiguration,
} from "../models/xamz-target-get-signing-configuration.js";
import {
  xAmzTargetPutSigningConfigurationSchema,
  type XAmzTargetPutSigningConfiguration,
} from "../models/xamz-target-put-signing-configuration.js";
import type { Servers } from "../servers.js";

export class SigningConfigurationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Signing Configuration
   *
   * @remarks
   * Deletes the registry's signing configuration. Images pushed after deletion of the signing
   * configuration will no longer be automatically signed. For more information, see Managed signing
   * in the Amazon Elastic Container Registry User Guide. Deleting the signing configuration does
   * not affect existing image signatures.
   *
   * @returns Success
   *
   * @throws {@link SigningConfigurationApi.DeleteSigningConfigurationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSigningConfiguration(
    request: SigningConfigurationApi.DeleteSigningConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SigningConfigurationApi.DeleteSigningConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteSigningConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonElasticContainerRegistrySigningConfigurationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SigningConfigurationApi.DeleteSigningConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Signing Configuration
   *
   * @remarks
   * Retrieves the registry's signing configuration, which defines rules for automatically signing
   * images using Amazon Web Services Signer. For more information, see Managed signing in the
   * Amazon Elastic Container Registry User Guide.
   *
   * @returns Success
   *
   * @throws {@link SigningConfigurationApi.GetSigningConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSigningConfiguration(
    request: SigningConfigurationApi.GetSigningConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, SigningConfigurationApi.GetSigningConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSigningConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetSigningConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SigningConfigurationApi.GetSigningConfigurationError,
      },
      options,
    );
  }

  /**
   * Put Signing Configuration
   *
   * @remarks
   * Creates or updates the registry's signing configuration, which defines rules for automatically
   * signing images with Amazon Web Services Signer. For more information, see Managed signing in
   * the Amazon Elastic Container Registry User Guide. To successfully generate a signature, the IAM
   * principal pushing images must have permission to sign payloads with the Amazon Web Services
   * Signer signing profile referenced in the signing configuration.
   *
   * @returns Success
   *
   * @throws {@link SigningConfigurationApi.PutSigningConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEcrError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putSigningConfiguration(
    request: SigningConfigurationApi.PutSigningConfigurationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SigningConfigurationApi.PutSigningConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutSigningConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutSigningConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SigningConfigurationApi.PutSigningConfigurationError,
      },
      options,
    );
  }
}

export namespace SigningConfigurationApi {
  export type DeleteSigningConfigurationRequest = {
    xAmzTarget: XAmzTargetAmazonElasticContainerRegistrySigningConfigurationApi;
  };

  export class DeleteSigningConfigurationError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSigningConfigurationError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSigningConfigurationRequest = {
    xAmzTarget: XAmzTargetGetSigningConfiguration;
  };

  export class GetSigningConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSigningConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PutSigningConfigurationRequestParams = {
    xAmzTarget: XAmzTargetPutSigningConfiguration;
  };

  export class PutSigningConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutSigningConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
