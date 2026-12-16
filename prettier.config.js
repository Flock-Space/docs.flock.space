//  @ts-check

/** @type {import('prettier').Config} */
const config = {
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindFunctions: ['cn', 'tv'],
  singleQuote: true,
  trailingComma: 'all',
  arrowParens: 'avoid',
  semi: false,
  printWidth: 80,
}

export default config
