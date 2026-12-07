import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AmazonEcrAmazonElasticContainerRegistryEcrApi } from "./resources/amazon-ecr-amazon-elastic-container-registry-ecr-api.js";
import { LifecyclePolicy } from "./resources/lifecycle-policy.js";
import { Operations } from "./resources/operations.js";
import { PullThroughCacheRuleApi } from "./resources/pull-through-cache-rule-api.js";
import { PullTimeUpdateExclusion } from "./resources/pull-time-update-exclusion.js";
import { RegistryPolicy } from "./resources/registry-policy.js";
import { ReplicationBackfill } from "./resources/replication-backfill.js";
import { RepositoryCreationTemplateApi } from "./resources/repository-creation-template-api.js";
import { RepositoryPolicy } from "./resources/repository-policy.js";
import { SigningConfigurationApi } from "./resources/signing-configuration-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon Elastic Container Registry. 6
 * operation(s).
 */
export class AmazonEcrClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #amazonEcrAmazonElasticContainerRegistryEcrApi?: AmazonEcrAmazonElasticContainerRegistryEcrApi;
  #lifecyclePolicy?: LifecyclePolicy;
  #operations?: Operations;
  #pullThroughCacheRuleApi?: PullThroughCacheRuleApi;
  #pullTimeUpdateExclusion?: PullTimeUpdateExclusion;
  #registryPolicy?: RegistryPolicy;
  #replicationBackfill?: ReplicationBackfill;
  #repositoryCreationTemplateApi?: RepositoryCreationTemplateApi;
  #repositoryPolicy?: RepositoryPolicy;
  #signingConfigurationApi?: SigningConfigurationApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_ECR_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonEcrClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get amazonEcrAmazonElasticContainerRegistryEcrApi(): AmazonEcrAmazonElasticContainerRegistryEcrApi {
    return (this.#amazonEcrAmazonElasticContainerRegistryEcrApi ??=
      new AmazonEcrAmazonElasticContainerRegistryEcrApi(this.#rawClient, this.#servers, this.#auth));
  }

  get lifecyclePolicy(): LifecyclePolicy {
    return (this.#lifecyclePolicy ??= new LifecyclePolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get pullThroughCacheRuleApi(): PullThroughCacheRuleApi {
    return (this.#pullThroughCacheRuleApi ??= new PullThroughCacheRuleApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get pullTimeUpdateExclusion(): PullTimeUpdateExclusion {
    return (this.#pullTimeUpdateExclusion ??= new PullTimeUpdateExclusion(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get registryPolicy(): RegistryPolicy {
    return (this.#registryPolicy ??= new RegistryPolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get replicationBackfill(): ReplicationBackfill {
    return (this.#replicationBackfill ??= new ReplicationBackfill(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get repositoryCreationTemplateApi(): RepositoryCreationTemplateApi {
    return (this.#repositoryCreationTemplateApi ??= new RepositoryCreationTemplateApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get repositoryPolicy(): RepositoryPolicy {
    return (this.#repositoryPolicy ??= new RepositoryPolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get signingConfigurationApi(): SigningConfigurationApi {
    return (this.#signingConfigurationApi ??= new SigningConfigurationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
