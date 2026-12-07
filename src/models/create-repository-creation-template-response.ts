import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  repositoryCreationTemplateSchema,
  type RepositoryCreationTemplate,
} from "./repository-creation-template.js";

export type CreateRepositoryCreationTemplateResponse = {
  /** The registry ID associated with the request. */
  registryId?: string;
  repositoryCreationTemplate?: RepositoryCreationTemplate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRepositoryCreationTemplateResponseSchema: Schema<CreateRepositoryCreationTemplateResponse> =
  s.object<CreateRepositoryCreationTemplateResponse>(
    {
      registryId: s.optional(s.string()),
      repositoryCreationTemplate: s.optional(s.lazy(() => repositoryCreationTemplateSchema)),
    },
    { additionalProperties: s.json() },
  );
