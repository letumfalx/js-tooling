import { conform } from "@ionic/utils-array";
import type { Linter } from "eslint";
import globals from "globals";
import { withFilesOption } from "../utils.js";

export type GlobalsConfigOptions = {
  /** The file/s where to set this configuration. */
  files?: undefined | null | string | string[];
};

/**
 * Adds globals to the language option.
 *
 * @param list The list of globals to add
 * @param options Additional options
 * @returns The config object
 * @throws If list is empty
 */
export function globalsConfig(
  list: keyof typeof globals | (keyof typeof globals)[],
  options: undefined | GlobalsConfigOptions = {}
): Linter.Config {
  list = conform(list);
  if (list.length <= 0) throw new Error("list is empty");

  const { files } = options;
  const value: {
    [
      Key in (typeof globals)[keyof typeof globals][(typeof globals)[keyof typeof globals][keyof (typeof globals)[keyof typeof globals]]]
    ]: (typeof globals)[keyof typeof globals][keyof (typeof globals)[keyof typeof globals]][Key];
  } = {};
  for (const key of list) {
    Object.assign(value, globals[key]);
  }

  return withFilesOption(files, {
    languageOptions: {
      globals: value,
    },
  });
}
