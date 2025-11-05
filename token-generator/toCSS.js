import StyleDictionary from "style-dictionary";
import { register } from "@tokens-studio/sd-transforms";
import {
  BASE_CONFIG,
  BASE_PATH,
  BASE_SOURCE,
  buildPlatforms,
} from "./common.js";
import metadata from "../tokens/$metadata.json" with { type: "json" };

const filenames = metadata.tokenSetOrder;

// Register the tokens studio transforms
register(StyleDictionary, {
  casing: "kebab",
});

const configs = filenames.map((filename) => {
  return {
    source: [...BASE_SOURCE, `${BASE_PATH}/*.json`, `${BASE_PATH}/**/*.json`],
    platforms: {
      css: {
        ...BASE_CONFIG,
        files: [
          {
            destination: `${filename}.css`,
            filter: (token) => {
              return (
                token.filePath.split(".json")[0] === `${BASE_PATH}/${filename}`
              );
            },
            format: "css/variables",
            options: {
              outputReferences: true,
              showFileHeader: false,
              selector:
                filename === "tailwind-config"
                  ? ":root, :host"
                  : ".catalyst-app",
            },
          },
        ],
      },
    },
  };
});

await buildPlatforms(configs);
