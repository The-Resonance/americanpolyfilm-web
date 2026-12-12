import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),

  // Vendored shadcn/ui primitives.
  //
  // These files are copied verbatim from ui.shadcn.com and re-synced with
  // `npx shadcn@latest add <component>`, so a fix applied here is silently
  // reverted by the next sync. React 19's compiler rules flag three of them
  // (carousel, sidebar, use-mobile), which is enough to make `npm run lint`
  // fail in a project on the day it is created, on code its owner never wrote.
  // Scoped off for vendored paths only — everything we write is still checked.
  {
    files: ["components/ui/**", "hooks/use-mobile.ts"],
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/purity": "off",
    },
  },
]);

export default eslintConfig;
