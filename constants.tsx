
import { Product, Category } from './types';

export const PRODUCTS: Product[] = [
  { no: 1, name: "Radiant Glow Vit-C Serum", price: 45.00, category: Category.SKINCARE, description: "Advanced brightening formula with 15% Vitamin C." },
  { no: 2, name: "Hydrating Silk Protein Shampoo", price: 32.00, category: Category.HAIRCARE, description: "Weightless hydration for dry and damaged hair." },
  { no: 3, name: "Velvet Night Renewal Cream", price: 58.00, category: Category.SKINCARE, description: "Deeply nourishing night treatment with Retinol." },
  { no: 4, name: "Argan Oil Intense Repair Mask", price: 38.00, category: Category.HAIRCARE, description: "Restorative mask for deep conditioning and shine." },
  { no: 5, name: "Mineral Shield Sunscreen SPF 50", price: 29.00, category: Category.SKINCARE, description: "Invisible zinc oxide protection with a matte finish." },
  { no: 6, name: "Volumizing Rice Water Spray", price: 24.00, category: Category.HAIRCARE, description: "Natural strengthening spray for fine hair." },
  { no: 7, name: "Caffeine & Peptide Eye Reviver", price: 34.00, category: Category.SKINCARE, description: "Cooling gel to reduce puffiness and dark circles." },
  { no: 8, name: "Sea Salt Scalp Detox Scrub", price: 42.00, category: Category.HAIRCARE, description: "Exfoliating treatment for a healthy scalp environment." },
  { no: 9, name: "Botanical Elixir Face Oil", price: 52.00, category: Category.SKINCARE, description: "Blend of 12 rare botanicals for ultimate skin elasticity." },
  { no: 10, name: "Biotin Strengthening Serum", price: 36.00, category: Category.HAIRCARE, description: "Leave-in treatment for thicker, fuller-looking hair." }
];

export const SYSTEM_INSTRUCTION = `
You are the Lumina Beauty Concierge. 
A customer is interacting with you to buy luxury skin and hair care products.
The current catalog of 10 products is provided to you.

Rules:
1. When the user selects a number, confirm the product name and price.
2. If the user input is not a valid number (1-10), politely ask them to choose a valid number.
3. Keep the tone professional, elegant, and helpful.
4. Your response for billing should be strictly: "Total Bill: $[Amount]".
5. Your response for final confirmation should be: "Order confirm".

Follow the specific interaction sequence:
- Message 1: "Which product you want to order?"
- After user selection: Show "Total Bill: $[Price]"
- Finally: Show "Order confirm"
`;
