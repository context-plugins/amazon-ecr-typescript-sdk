import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the upstream source registry associated with the pull through cache rule. */
export const UpstreamRegistryPullThroughCacheRule = {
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
export type UpstreamRegistryPullThroughCacheRule =
  | (typeof UpstreamRegistryPullThroughCacheRule)[keyof typeof UpstreamRegistryPullThroughCacheRule]
  | (string & {});

export const upstreamRegistryPullThroughCacheRuleSchema: EnumSchema<UpstreamRegistryPullThroughCacheRule> =
  s.enumOf<UpstreamRegistryPullThroughCacheRule>(UpstreamRegistryPullThroughCacheRule);
