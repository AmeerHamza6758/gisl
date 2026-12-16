import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "no-restricted-globals": [
        "error",
        { name: "fbq", message: "Use track()/pageView() from @/lib/analytics instead of fbq." },
      ],
      "no-restricted-properties": [
        "error",
        { object: "window", property: "fbq", message: "Use track()/pageView() from @/lib/analytics instead of window.fbq." },
      ],
    },
  },
  {
    files: ["lib/analytics/providers/meta-pixel.ts"],
    rules: {
      "no-restricted-globals": "off",
      "no-restricted-properties": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
