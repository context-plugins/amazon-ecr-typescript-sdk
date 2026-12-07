import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RepositoryCatalogData = {
  /** The short description of the repository. */
  description?: string;
  /**
   * The architecture tags that are associated with the repository. Only supported operating system
   * tags appear publicly in the Amazon ECR Public Gallery. For more information, see
   * RepositoryCatalogDataInput.
   */
  architectures?: string[];
  /**
   * The operating system tags that are associated with the repository. Only supported operating
   * system tags appear publicly in the Amazon ECR Public Gallery. For more information, see
   * RepositoryCatalogDataInput.
   */
  operatingSystems?: string[];
  /** The URL that contains the logo that's associated with the repository. */
  logoUrl?: string;
  /**
   * The longform description of the contents of the repository. This text appears in the repository
   * details on the Amazon ECR Public Gallery.
   */
  aboutText?: string;
  /**
   * The longform usage details of the contents of the repository. The usage text provides context
   * for users of the repository.
   */
  usageText?: string;
  /** Indicates whether the repository is certified by Amazon Web Services Marketplace. */
  marketplaceCertified?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryCatalogDataSchema: Schema<RepositoryCatalogData> = s.object<RepositoryCatalogData>(
  {
    description: s.optional(s.string()),
    architectures: s.optional(s.array(s.string())),
    operatingSystems: s.optional(s.array(s.string())),
    logoUrl: s.optional(s.string()),
    aboutText: s.optional(s.string()),
    usageText: s.optional(s.string()),
    marketplaceCertified: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
