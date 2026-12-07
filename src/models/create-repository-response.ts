import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { repositorySchema, type Repository } from "./repository.js";

export type CreateRepositoryResponse = {
  repository?: Repository;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRepositoryResponseSchema: Schema<CreateRepositoryResponse> =
  s.object<CreateRepositoryResponse>(
    {
      repository: s.optional(s.lazy(() => repositorySchema)),
    },
    { additionalProperties: s.json() },
  );
