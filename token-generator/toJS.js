const { registerTransforms } = require("@tokens-studio/sd-transforms");
const StyleDictionary = require("style-dictionary");
const {
  BASE_CONFIG,
  BASE_PATH,
  BASE_SOURCE,
  buildPlatforms,
} = require("./common");
const metadata = require("../app/frontend/Catalyst/tokens/$metadata.json");

const filenames = metadata.tokenSetOrder;

registerTransforms(StyleDictionary);

const configs = filenames.map((filename) => {
  return {
    source: [...BASE_SOURCE, `${BASE_PATH}/*.json`, `${BASE_PATH}/**/*.json`],
    platforms: {
      js: {
        ...BASE_CONFIG,
        files: [
          {
            destination: `${filename}.js`,
            filter: (token) => {
              return (
                token.filePath.split(".json")[0] === `${BASE_PATH}/${filename}`
              );
            },
            format: "javascript/es6",
            options: {
              outputReferences: true,
              showFileHeader: false,
            },
          },
        ],
      },
    },
  };
});

buildPlatforms(configs);
