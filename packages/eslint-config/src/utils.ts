import { conform } from "@ionic/utils-array";
import type { Linter } from "eslint";
import type { Except } from "type-fest";

/**
 * Adds `files` config property to the given eslint config if given is not
 * empty.
 *
 * @param files The file paths to add
 * @param config The config where to add the `files` property
 * @returns A new config object if added, otherwise the original passed config
 */
export function withFilesOption(
  files: undefined | null | string | string[],
  config: Except<Linter.Config, "files">
): Linter.Config {
  files = conform(files).filter(Boolean);

  return files.length > 0 ? { ...config, files } : config;
}
