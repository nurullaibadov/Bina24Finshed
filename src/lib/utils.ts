import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string = 'AZN') {
    return new Intl.NumberFormat('az-AZ', {
        style: 'currency',
        currency: currency === 'AZN' ? 'AZN' : currency,
        maximumFractionDigits: 0,
    }).format(price);
}
