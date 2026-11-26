import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import eslintReact from "@eslint-react/eslint-plugin";
import tseslint from "typescript-eslint";

const SRC = ["src/**/*.{js,jsx,ts,tsx}"];
const TS = ["**/*.{ts,tsx}"];

const unusedVarsOptions = {
  argsIgnorePattern: "^_",
  caughtErrors: "none",
  ignoreRestSiblings: true,
};

export default [
  {
    ignores: ["build/", "coverage/"],
  },
  js.configs.recommended,
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
    },
    rules: {
      "no-unused-vars": ["error", unusedVarsOptions],
      "prefer-const": "error",
      "no-var": "error",
      eqeqeq: ["error", "smart"],
      "no-return-await": "error",
      "require-atomic-updates": "off",
    },
  },

  // App source: browser + JSX
  {
    ...eslintReact.configs.recommended,
    files: SRC,
  },
  {
    ...reactHooks.configs.flat["recommended-latest"],
    files: SRC,
  },
  {
    files: SRC,
    rules: {
      // Already covered by the official react-hooks plugin above
      "@eslint-react/error-boundaries": "off",
      "@eslint-react/exhaustive-deps": "off",
      "@eslint-react/purity": "off",
      "@eslint-react/rules-of-hooks": "off",
      "@eslint-react/set-state-in-effect": "off",
      "@eslint-react/set-state-in-render": "off",
      "@eslint-react/static-components": "off",
      "@eslint-react/no-nested-component-definitions": "off",
      "@eslint-react/unsupported-syntax": "off",
      "@eslint-react/use-memo": "off",
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: globals.browser,
    },
  },

  // TypeScript files
  ...tseslint.configs.recommended.map((config) => ({ ...config, files: TS })),
  {
    files: TS,
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": ["error", unusedVarsOptions],
    },
  },

  // Tests and mocks
  {
    files: [
      "src/**/*.test.{js,jsx,ts,tsx}",
      "src/**/__mocks__/**/*.{js,jsx,ts,tsx}",
      "src/setupTests.{js,ts}",
      "src/test/**/*.{js,jsx,ts,tsx}",
    ],
    languageOptions: {
      globals: { ...globals.browser, ...globals.jest, ...globals.node },
    },
  },

  // Root tooling config (Node)
  {
    files: ["*.js", "*.mjs"],
    ignores: ["eslint.config.mjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { ...globals.node, ...globals.jest },
    },
  },
  {
    files: ["vite.config.ts", "eslint.config.mjs"],
    languageOptions: {
      sourceType: "module",
      globals: globals.node,
    },
  },
];
