import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the upstream registry. */
export const UpstreamRegistry = {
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
export type UpstreamRegistry = (typeof UpstreamRegistry)[keyof typeof UpstreamRegistry] | (string & {});

export const upstreamRegistrySchema: EnumSchema<UpstreamRegistry> =
  s.enumOf<UpstreamRegistry>(UpstreamRegistry);
