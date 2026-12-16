import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "my-travel-site/**",
      "app-backup/**",
      "components-backup/**",
      "scripts/backup-tour-ouarzazate-20261026-141140/**",
      "scripts/webp-reference-backup/**",
    ],
  },
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
      "@next/next/no-img-element": "off",
      "import/no-anonymous-default-export": "off",
    },
  },
  {
    // Scripts de mantenimiento de la raíz: Node en formato CommonJS.
    files: ["fix*.js"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
];
