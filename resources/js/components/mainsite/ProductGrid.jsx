import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, loading }) {
    if (loading) {
        return <div className="loading">Loading products...</div>;
    }

    if (!products.length) {
        return <div className="no-products">No products found</div>;
    }

    return (
        <div className="product-grid">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}