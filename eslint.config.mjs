<<<<<<< ours
<<<<<<< ours
import js from '@eslint/js';export default [js.configs.recommended,{ignores:['node_modules/**','.next/**','dist/**','coverage/**']},{files:['**/*.{ts,tsx}'],languageOptions:{parserOptions:{ecmaVersion:'latest',sourceType:'module'}},rules:{'no-unused-vars':'off','no-undef':'off'}}];
=======
=======
>>>>>>> theirs
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/dist/**",
      "**/coverage/**",
      "playwright-report/**",
      "test-results/**",
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
);
<<<<<<< ours
>>>>>>> theirs
=======
>>>>>>> theirs
