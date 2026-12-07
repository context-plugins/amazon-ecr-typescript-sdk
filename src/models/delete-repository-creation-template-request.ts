import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRepositoryCreationTemplateRequest = {
  /** The repository namespace prefix associated with the repository creation template. */
  prefix: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRepositoryCreationTemplateRequestSchema: Schema<DeleteRepositoryCreationTemplateRequest> =
  s.object<DeleteRepositoryCreationTemplateRequest>(
    {
      prefix: s.string(),
    },
    { additionalProperties: s.json() },
  );
