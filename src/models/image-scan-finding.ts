import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { severitySchema, type Severity } from "./severity.js";

export type ImageScanFinding = {
  /** The name associated with the finding, usually a CVE number. */
  name?: string;
  /** The description of the finding. */
  description?: string;
  /** A link containing additional details about the security vulnerability. */
  uri?: string;
  /** The finding severity. */
  severity?: Severity;
  /** A collection of attributes of the host from which the finding is generated. */
  attributes?: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageScanFindingSchema: Schema<ImageScanFinding> = s.object<ImageScanFinding>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    uri: s.optional(s.string()),
    severity: s.optional(s.lazy(() => severitySchema)),
    attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
  },
  { additionalProperties: s.json() },
);
