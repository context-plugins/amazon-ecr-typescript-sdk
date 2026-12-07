import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the upstream registry associated with the pull through cache rule. */
export const UpstreamRegistryCreatePullThroughCacheRuleResponse = {
  Ecr: "ecr",
  EcrPublic: "ecr-public",
  Quay: "quay",
  K8S: "k8s",
  DockerHub: "docker-hub",
  GithubContainerRegistry: "github-container-registry",
  AzureContainerRegistry: "azure-container-registry",
  GitlabContainerRegistry: "gitlab-container-registry",
  Chainguard: "chainguard",
} as const;
export type UpstreamRegistryCreatePullThroughCacheRuleResponse =
  | (typeof UpstreamRegistryCreatePullThroughCacheRuleResponse)[keyof typeof UpstreamRegistryCreatePullThroughCacheRuleResponse]
  | (string & {});

export const upstreamRegistryCreatePullThroughCacheRuleResponseSchema: EnumSchema<UpstreamRegistryCreatePullThroughCacheRuleResponse> =
  s.enumOf<UpstreamRegistryCreatePullThroughCacheRuleResponse>(
    UpstreamRegistryCreatePullThroughCacheRuleResponse,
  );
