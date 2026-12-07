import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { upstreamRegistrySchema, type UpstreamRegistry } from "./upstream-registry.js";

export type CreatePullThroughCacheRuleRequest = {
  /**
   * The repository name prefix to use when caching images from the source registry. There is always
   * an assumed / applied to the end of the prefix. If you specify ecr-public as the prefix, Amazon
   * ECR treats that as ecr-public/.
   */
  ecrRepositoryPrefix: string;
  /**
   * The registry URL of the upstream public registry to use as the source for the pull through
   * cache rule. The following is the syntax to use for each supported upstream registry. Amazon ECR
   * (ecr) – .dkr.ecr..amazonaws.com Amazon ECR Public (ecr-public) – public.ecr.aws Docker Hub
   * (docker-hub) – registry-1.docker.io GitHub Container Registry (github-container-registry) –
   * ghcr.io GitLab Container Registry (gitlab-container-registry) – registry.gitlab.com Kubernetes
   * (k8s) – registry.k8s.io Microsoft Azure Container Registry (azure-container-registry) –
   * .azurecr.io Quay (quay) – quay.io
   */
  upstreamRegistryUrl: string;
  /**
   * The Amazon Web Services account ID associated with the registry to create the pull through
   * cache rule for. If you do not specify a registry, the default registry is assumed.
   */
  registryId?: string;
  /** The name of the upstream registry. */
  upstreamRegistry?: UpstreamRegistry;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that
   * identifies the credentials to authenticate to the upstream registry.
   */
  credentialArn?: string;
  /**
   * Amazon Resource Name (ARN) of the IAM role to be assumed by Amazon ECR to authenticate to the
   * ECR upstream registry. This role must be in the same account as the registry that you are
   * configuring.
   */
  customRoleArn?: string;
  /**
   * The repository name prefix of the upstream registry to match with the upstream repository name.
   * When this field isn't specified, Amazon ECR will use the ROOT.
   */
  upstreamRepositoryPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPullThroughCacheRuleRequestSchema: Schema<CreatePullThroughCacheRuleRequest> =
  s.object<CreatePullThroughCacheRuleRequest>(
    {
      ecrRepositoryPrefix: s.string(),
      upstreamRegistryUrl: s.string(),
      registryId: s.optional(s.string()),
      upstreamRegistry: s.optional(s.lazy(() => upstreamRegistrySchema)),
      credentialArn: s.optional(s.string()),
      customRoleArn: s.optional(s.string()),
      upstreamRepositoryPrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
