
import React from 'react';
import { Sparkles, Menu, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const Header: React.FC = () => {
    const { toggleCart, cartCount } = useCart();
    return (
        <header className="w-full relative z-10 py-6 px-4 md:px-8 border-b border-amber-900/5 bg-[#FDFBF7]/80 backdrop-blur-sm sticky top-0">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-1 group cursor-pointer">
                    <Menu className="w-6 h-6 text-amber-900 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="flex flex-col items-center">
                    <div className="flex items-center gap-3 mb-1">
                        <Sparkles className="text-amber-600 w-5 h-5 animate-pulse" />
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tighter decoration-amber-400 decoration-1 underline-offset-4">
                            LUMINA
                        </h1>
                        <Sparkles className="text-amber-600 w-5 h-5 animate-pulse delay-75" />
                    </div>
                    <p className="text-[10px] text-amber-800/60 uppercase tracking-[0.3em] font-medium">Beauty Concierge</p>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleCart}
                        className="relative p-2 hover:bg-amber-50 rounded-full transition-colors group"
                    >
                        <ShoppingBag className="w-5 h-5 text-amber-900" />
                        {cartCount > 0 && (
                            <span className="absolute top-0 right-0 w-4 h-4 bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <div className="hidden md:flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-xs text-amber-900 font-medium">Concierge Available</span>
                    </div>
                </div>
            </div>
        </header>
    );
};
