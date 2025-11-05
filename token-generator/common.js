import StyleDictionary from "style-dictionary";

export const BASE_PATH = "tokens";

export const BASE_CONFIG = {
  buildPath: "app/tokens",
  transformGroup: "tokens-studio",
};

export const BASE_SOURCE = [
  `${BASE_PATH}/key-variables.json`,
  `${BASE_PATH}/tailwind-config.json`,
  `${BASE_PATH}/tailwind-utilities.json`,
  `${BASE_PATH}/catalyst.json`,
];

export const buildPlatforms = async (configs) => {
  for (const config of configs) {
    const sd = new StyleDictionary(config);

    await sd.cleanAllPlatforms();
    await sd.buildAllPlatforms();
  }
};
