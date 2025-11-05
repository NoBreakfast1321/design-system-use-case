const StyleDictionary = require("style-dictionary");

const BASE_PATH = "app/frontend/Catalyst/tokens";

const BASE_CONFIG = {
  buildPath: `${BASE_PATH}/output/`,
  transformGroup: "tokens-studio",
};

const BASE_SOURCE = [
  `${BASE_PATH}/key-variables.json`,
  `${BASE_PATH}/tailwind-config.json`,
  `${BASE_PATH}/tailwind-utilities.json`,
  `${BASE_PATH}/catalyst.json`,
];

const buildPlatforms = (configs) => {
  configs.forEach((config) => {
    const sd = StyleDictionary.extend(config);

    sd.cleanAllPlatforms();
    sd.buildAllPlatforms();
  });
};

module.exports = {
  BASE_CONFIG,
  BASE_PATH,
  BASE_SOURCE,
  buildPlatforms,
};
