import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettierConfig from "eslint-config-prettier";
import globals from "globals";

export default [
  {
    ignores: [
      "node_modules/**",
      "coverage/**",
      "output/**",
      "*.js",
      "!*.config.js",
      "!*.config.mjs"
    ]
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts", "**/*.js"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        sourceType: "module",
        ecmaVersion: 2017,
        ecmaFeatures: {
          globalReturn: true
        }
      },
      globals: {
        ...globals.node,
        ...globals.browser,
        config: true,
        Log: true,
        MM: true,
        Module: true,
        moment: true
      }
    },
    rules: {
      "@typescript-eslint/no-explicit-any": "warn"
    }
  },
  prettierConfig
];
