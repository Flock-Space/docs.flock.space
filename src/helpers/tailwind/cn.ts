import { clsx, type ClassValue } from 'clsx'

import { twMerge } from './twMerge'

function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export { cn }
