# Lumina Beauty Concierge - Optimization & Enhancement Plan

## Phase 1: Architectural Optimization (Code Quality)
Currently, the entire application logic resides in a single `App.tsx` file. We will refactor this to improve maintainability and scalability.

- **Create Component Architecture**:
  - `components/layout/Header.tsx`: Isolate the branding and header logic.
  - `components/shop/ProductCard.tsx`: Reusable card component for products.
  - `components/shop/ProductGrid.tsx`: Grid layout to replace the HTML table.
  - `components/concierge/ChatInterface.tsx`: Encapsulate the chat logic and UI.
  - `components/concierge/ChatMessage.tsx`: Individual message styling.
- **State Management**:
  - Extract chat logic into a custom hook `useConcierge`.

## Phase 2: Visual & UX "Amazing" Upgrade
Transform the interface from a basic list to a premium, immersive digital boutique.

- **Design Aesthetic**:
  - **Theme**: "Midnight Gold" & "Alabaster Silk". Deep interactive backgrounds with glassmorphism.
  - **Typography**: Refine `Playfair Display` usage for headings to feel more editorial.
- **Product Presentation**:
  - Check the `ProductGrid`. Replace the table with interactive **Product Cards**.
  - **Interaction**: Hovering over a card creates a "spotlight" effect. Clicking "Select" auto-sends the choice to the concierge.
- **Concierge Experience**:
  - Make the chat feel like a live luxury assistant.
  - Add "Typing..." animations.
  - **Smart Actions**: Add "Quick Reply" chips (e.g., [Confirm Order], [View Details]).

## Phase 3: Features & Polish
- **Animations**: Use `framer-motion` for page entry, list staggering, and chat bubble appearance.
- **Responsive**: Ensure mobile perfection (sticky chat button on mobile).
- **Images**: (Optional) Generate or use high-quality placeholder images for the 10 products to make the catalog pop.

## Execution Steps
1.  **scaffold**: Create directory structure (`src/components`, `src/hooks`).
2.  **refactor**: Split `App.tsx` into smaller components.
3.  **style**: Apply the new premium design system (CSS/Tailwind updates).
4.  **animate**: Add `framer-motion` for the "Wow" factor.
