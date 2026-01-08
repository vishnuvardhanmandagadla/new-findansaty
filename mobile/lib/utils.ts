import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for merging Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format price with Indian Rupee symbol
export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

// Format date
export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Truncate text with ellipsis
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + '...';
}

// Get gender label
export function getGenderLabel(gender: 'male' | 'female' | 'any'): string {
  const labels = {
    male: 'Men Only',
    female: 'Women Only',
    any: 'Co-ed',
  };
  return labels[gender];
}

// Delay utility for simulating loading
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
