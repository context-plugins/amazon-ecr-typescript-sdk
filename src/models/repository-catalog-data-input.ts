import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RepositoryCatalogDataInput = {
  /**
   * A short description of the contents of the repository. This text appears in both the image
   * details and also when searching for repositories on the Amazon ECR Public Gallery.
   */
  description?: string;
  /**
   * The system architecture that the images in the repository are compatible with. On the Amazon
   * ECR Public Gallery, the following supported architectures appear as badges on the repository
   * and are used as search filters. If an unsupported tag is added to your repository catalog data,
   * it's associated with the repository and can be retrieved using the API but isn't discoverable
   * in the Amazon ECR Public Gallery. ARM ARM 64 x86 x86-64
   */
  architectures?: string[];
  /**
   * The operating systems that the images in the repository are compatible with. On the Amazon ECR
   * Public Gallery, the following supported operating systems appear as badges on the repository
   * and are used as search filters. If an unsupported tag is added to your repository catalog data,
   * it's associated with the repository and can be retrieved using the API but isn't discoverable
   * in the Amazon ECR Public Gallery. Linux Windows
   */
  operatingSystems?: string[];
  /**
   * The base64-encoded repository logo payload. The repository logo is only publicly visible in the
   * Amazon ECR Public Gallery for verified accounts.
   */
  logoImageBlob?: string;
  /**
   * A detailed description of the contents of the repository. It's publicly visible in the Amazon
   * ECR Public Gallery. The text must be in markdown format.
   */
  aboutText?: string;
  /**
   * Detailed information about how to use the contents of the repository. It's publicly visible in
   * the Amazon ECR Public Gallery. The usage text provides context, support information, and
   * additional usage details for users of the repository. The text must be in markdown format.
   */
  usageText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryCatalogDataInputSchema: Schema<RepositoryCatalogDataInput> =
  s.object<RepositoryCatalogDataInput>(
    {
      description: s.optional(s.string()),
      architectures: s.optional(s.array(s.string())),
      operatingSystems: s.optional(s.array(s.string())),
      logoImageBlob: s.optional(s.string()),
      aboutText: s.optional(s.string()),
      usageText: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
