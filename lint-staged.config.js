/** @type {import('lint-staged').Config} */
const config = {
  // TypeScript/TSX: lint staged files, check format, then run full project type-check
  "*.{ts,tsx}": (files) => [
    `eslint --max-warnings=0 ${files.join(" ")}`,
    `prettier --check ${files.join(" ")}`,
    "pnpm tsc --noEmit", // project-wide — intentionally ignores the file list
  ],
  // JS/config files: format check only
  "*.{js,mjs,cjs}": (files) => [`prettier --check ${files.join(" ")}`],
  // Data/docs/styles: format check only
  "*.{json,md,css,yaml,yml}": (files) => [`prettier --check ${files.join(" ")}`],
};

export default config;
