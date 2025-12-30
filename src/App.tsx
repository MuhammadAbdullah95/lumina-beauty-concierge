
import React from 'react';
import { Header } from './components/layout/Header';
import { ProductGrid } from './components/shop/ProductGrid';
import { ChatInterface } from './components/concierge/ChatInterface';
import { useConcierge } from './hooks/useConcierge';
import { PRODUCTS } from './constants';
import { CartProvider } from './context/CartContext';
import { CartDrawer } from './components/cart/CartDrawer';
import { useCart } from './context/CartContext';

const MainContent: React.FC = () => {
  const { messages, isTyping, handleSendMessage } = useConcierge();
  const { addToCart, cart, cartTotal, toggleCart } = useCart();

  const handleProductSelect = (product: any) => {
    // Add to cart instead of just sending message
    addToCart(product);
  };

  const handleCheckout = () => {
    // 1. Construct the checkout message
    const itemDetails = cart.map(item => `- ${item.name} x${item.quantity}`).join('\n');
    const message = `I would like to proceed to checkout with the following items:\n${itemDetails}\n\nTotal: $${cartTotal.toFixed(2)}`;

    // 2. Send to concierge
    handleSendMessage(message);

    // 3. Close the drawer
    toggleCart();
  };

  return (
    <>
      <Header />
      <CartDrawer onCheckout={handleCheckout} />

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Product Catalog Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-serif text-gray-900 border-l-4 border-amber-500 pl-4">
              Curated Collection
            </h2>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
              FALL / WINTER 2025
            </span>
          </div>

          <ProductGrid
            products={PRODUCTS}
            onSelectProduct={handleProductSelect}
          />
        </div>

        {/* Concierge Section - Sticky on Desktop */}
        <div className="lg:col-span-5 relative">
          <div className="sticky top-24">
            <ChatInterface
              messages={messages}
              isTyping={isTyping}
              onSendMessage={handleSendMessage}
            />

            <div className="mt-6 text-center">
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                Protected by Lumina SecureTouch™
              </p>
            </div>
          </div>
        </div>

      </main>
    </>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col font-sans">
        <MainContent />
      </div>
    </CartProvider>
  );
};

export default App;
