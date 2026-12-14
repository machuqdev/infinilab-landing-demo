import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Recursively trim all string values in data object / array
 */
export function trimData<T>(data: T): T {
  if (data === null || data === undefined) {
    return data
  }
  if (typeof data === 'string') {
    return data.trim() as unknown as T
  }
  if (Array.isArray(data)) {
    return data.map((item) => trimData(item)) as unknown as T
  }
  if (typeof data === 'object' && !(data instanceof FormData) && !(data instanceof Blob) && !(data instanceof File)) {
    const trimmed: Record<string, any> = {}
    for (const [key, value] of Object.entries(data)) {
      trimmed[key] = trimData(value)
    }
    return trimmed as T
  }
  return data
}
