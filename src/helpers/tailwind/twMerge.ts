import { extendTailwindMerge } from 'tailwind-merge'
import { type TWMergeConfig } from 'tailwind-variants'

const twMergeConfig = {
  extend: {},
} satisfies TWMergeConfig

const twMerge = extendTailwindMerge(twMergeConfig)

export { twMerge }
