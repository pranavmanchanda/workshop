/** @type {import('lint-staged').Config} */
const config = {
  "*.{ts,tsx}": ["eslint --fix --max-warnings 0", "prettier --write"],
  "*.{js,mjs,cjs}": ["prettier --write"],
  "*.{json,md,yaml,yml,css}": ["prettier --write"],
};

export default config;
