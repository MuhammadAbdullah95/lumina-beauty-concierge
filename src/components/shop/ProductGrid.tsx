
import React from 'react';
import { Product } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
    products: Product[];
    onSelectProduct: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onSelectProduct }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
            {products.map((product, index) => (
                <ProductCard
                    key={product.no}
                    product={product}
                    index={index}
                    onSelect={onSelectProduct}
                />
            ))}
        </div>
    );
};
