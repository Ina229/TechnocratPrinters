import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function generateWhatsAppLink(message: string, phone: string = '+919829011091'): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone.replace(/[^\d]/g, '')}?text=${encodedMessage}`;
}

export function calculatePrice(basePrice: number, options: any, quantity: number): number {
  let price = basePrice;
  
  // Apply paper multiplier
  if (options.paper?.priceMultiplier) {
    price *= options.paper.priceMultiplier;
  }
  
  // Add finish cost
  if (options.finish?.price) {
    price += options.finish.price;
  }
  
  // Apply quantity pricing
  if (options.quantities) {
    const tier = options.quantities.find((q: any) => 
      quantity >= q.min && quantity <= q.max
    );
    if (tier) {
      price = tier.pricePerUnit * quantity;
    }
  }
  
  return Math.round(price);
}