import js from "@eslint/js";
import eslintReact from "@eslint-react/eslint-plugin";
import eslintPluginAstro from "eslint-plugin-astro";
import parser from "@typescript-eslint/parser";
import tseslint from "@typescript-eslint/eslint-plugin";
import { importX } from "eslint-plugin-import-x";

const eslintReactConfig = eslintReact.configs["recommended-typescript"];

export default [
  {
    ignores: ["node_modules/**", "dist/**"],
  },
  js.configs.recommended,
  {
    plugins: {
      "@typescript-eslint": tseslint,
    },
  },
  ...eslintPluginAstro.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: parser,
      parserOptions: {
        project: "./tsconfig.json",
      },
    },
    plugins: {
      "@typescript-eslint": tseslint,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
  {
    files: ["**/*.jsx", "**/*.tsx"],
    ...eslintReactConfig,
    languageOptions: {
      ...eslintReactConfig.languageOptions,
      parser: parser,
      parserOptions: {
        ...eslintReactConfig.languageOptions?.parserOptions,
        project: "./tsconfig.json",
      },
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
      },
    },
    plugins: {
      ...eslintReactConfig.plugins,
      "@typescript-eslint": tseslint,
    },
    rules: {
      ...eslintReactConfig.rules,
      "@eslint-react/set-state-in-effect": "off",
    },
    settings: {
      ...eslintReactConfig.settings,
    },
  },
  {
    files: ["**/*.js", "**/*.ts", "**/*.jsx", "**/*.tsx"],
    languageOptions: {
      globals: {
        window: "readonly",
        document: "readonly",
      },
    },
  },
  {
    files: ["scripts/**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: {
        URL: "readonly",
        console: "readonly",
        process: "readonly",
      },
    },
  },
  {
    plugins: {
      "import-x": importX,
    },
    rules: {
      "import-x/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
          ],
          "newlines-between": "always",
        },
      ],
    },
  },
];
