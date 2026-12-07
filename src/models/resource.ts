import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDetailsSchema, type ResourceDetails } from "./resource-details.js";

export type Resource = {
  details?: ResourceDetails;
  /** The ID of the resource. */
  id?: string;
  /** The tags attached to the resource. */
  tags?: Record<string, string>;
  /** The type of resource. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    details: s.optional(s.lazy(() => resourceDetailsSchema)),
    id: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
