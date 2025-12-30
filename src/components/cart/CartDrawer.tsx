
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

interface CartDrawerProps {
    onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onCheckout }) => {
    const { cart, isCartOpen, toggleCart, updateQuantity, removeFromCart, cartTotal } = useCart();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-[#FDFBF7] shadow-2xl z-50 flex flex-col border-l border-amber-900/10"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-amber-100 flex items-center justify-between bg-white/50 backdrop-blur-md">
                            <h2 className="text-2xl font-serif text-amber-900 flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5" /> Your Bag
                            </h2>
                            <button onClick={toggleCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                                    <ShoppingBag className="w-16 h-16 opacity-20" />
                                    <p className="text-sm tracking-widest uppercase">Your bag is empty</p>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.no} className="flex gap-4">
                                        <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-amber-900 font-serif font-bold text-xl shrink-0">
                                            {item.no}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-serif font-medium text-gray-900">{item.name}</h4>
                                            <p className="text-xs text-gray-500 mb-2">{item.category}</p>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3 border border-gray-200 rounded-full px-2 py-1">
                                                    <button onClick={() => updateQuantity(item.no, -1)} className="p-1 hover:text-amber-600">
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.no, 1)} className="p-1 hover:text-amber-600">
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <div className="text-right">
                                                    <span className="font-semibold text-amber-900 block">${(item.price * item.quantity).toFixed(2)}</span>
                                                    <button onClick={() => removeFromCart(item.no)} className="text-[10px] text-red-400 hover:text-red-600 underline decoration-dotted">Remove</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 bg-white border-t border-amber-100 space-y-4">
                                <div className="flex justify-between items-center text-lg font-serif">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span className="font-bold text-amber-900">${cartTotal.toFixed(2)}</span>
                                </div>
                                <button
                                    onClick={onCheckout}
                                    className="w-full py-4 bg-amber-900 text-white rounded-xl font-medium hover:bg-amber-800 transition-all shadow-lg shadow-amber-900/20 active:scale-[0.98]"
                                >
                                    Proceed to Checkout
                                </button>
                                <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest">Free Shipping & Returns</p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
