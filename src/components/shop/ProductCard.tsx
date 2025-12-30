
import React from 'react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
    product: Product;
    onSelect: (product: Product) => void;
    index: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
            className="group bg-white rounded-2xl p-6 border border-amber-100/50 shadow-sm hover:border-amber-200 transition-all cursor-pointer relative overflow-hidden"
            onClick={() => onSelect(product)}
        >
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-amber-900 text-white px-3 py-2 rounded-full flex items-center gap-2 shadow-lg transform translate-x-2 group-hover:translate-x-0 transition-transform">
                    <span className="text-xs font-medium">Add</span>
                    <Plus className="w-4 h-4" />
                </div>
            </div>

            <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-900 font-serif font-bold text-xl">
                    {product.no}
                </div>
                <span className="text-amber-900 font-bold text-lg">${product.price.toFixed(2)}</span>
            </div>

            <h3 className="font-serif text-xl text-gray-900 font-semibold mb-2 leading-tight group-hover:text-amber-800 transition-colors">
                {product.name}
            </h3>

            <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                {product.description}
            </p>

            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 uppercase tracking-wide">
                {product.category}
            </div>
        </motion.div>
    );
};
