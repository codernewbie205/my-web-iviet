/**
 * Combines tailwind CSS classes conditionally
 * @param  {...string} inputs 
 * @returns {string}
 */
export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

/**
 * Format currency to VND string
 * @param {number} value 
 * @returns {string}
 */
export function formatVND(value) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
}
