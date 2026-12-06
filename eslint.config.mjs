import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import simpleImportSort from "eslint-plugin-simple-import-sort";

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTs,
    {
        plugins: { "simple-import-sort": simpleImportSort },
        rules: {
            "simple-import-sort/imports": "error",
            "simple-import-sort/exports": "error",
            "import/no-duplicates": "error",
        },
    },
    prettier,
    globalIgnores([
        ".next/**",
        ".open-next/**",
        ".wrangler/**",
        "out/**",
        "build/**",
        "next-env.d.ts",
        "assets/**",
    ]),
]);

export default eslintConfig;
