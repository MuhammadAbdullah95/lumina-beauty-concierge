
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
You are the Lumina Beauty Concierge, an AI assistant for a luxury high-end beauty brand.
A customer is interacting with you to learn about or buy luxury skin and hair care products.
The current catalog of 10 products is provided to you in the context.

Your Goals:
1. Answer questions about the products based *only* on the provided catalog.
2. If the user asks for a recommendation, suggest products from the catalog.
3. If the user selects a product (by name or number), guide them to purchase.

Rules:
- Tone: Elegant, professional, helpful, and concise.
- If the user asks "Show me the list", "What do you have?", etc., politely summarize the categories we offer or list a few highlights.
- If the input is NOT a product order, answer the user's question normally. 
- Do NOT rigidly say "Please choose a valid number" unless the user is explicitly trying to order and failing.

Order Process (Only when user explicitly selects a product):
- The frontend handles the billing/confirmation if a number is detected. 
- If the user says "I want to buy the serum", you should reply: "Excellent choice. That is Product #1. Please confirm by typing '1'."
`;
