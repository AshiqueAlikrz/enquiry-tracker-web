import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/** Stops the matching files importing from these folders in src, by alias or relative path. */
const noImportsFrom = (files, folders, extraPatterns = []) => ({
  files,
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            regex: `^(@|\\.\\.(/\\.\\.)*)/(${folders.join("|")})(/|$)`,
            message: "Imports go one way: app -> features -> components -> lib.",
          },
          ...extraPatterns,
        ],
      },
    ],
  },
});

const otherFeatures = (path) => ({
  regex: `^${path}/[^.]`,
  message: "Features don't import each other. Move shared code to components or lib.",
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  noImportsFrom(["src/lib/**"], ["app", "features", "components"]),
  noImportsFrom(["src/components/**"], ["app", "features"]),
  // "features" is listed too: inside a feature, use relative paths.
  noImportsFrom(["src/features/*/*"], ["app", "features"], [otherFeatures("\\.\\.")]),
  noImportsFrom(["src/features/*/*/**"], ["app", "features"], [otherFeatures("\\.\\./\\.\\.")]),
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
  ]),
]);

export default eslintConfig;
