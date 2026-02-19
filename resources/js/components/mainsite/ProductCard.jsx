import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
    const [isHovered, setIsHovered] = useState(false);

    const handleAddToCart = () => {
        // Dispatch add to cart action
        console.log('Added to cart:', product.id);
    };

    return (
        <div 
            className="product-card"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="product-image">
                <img 
                    src={product.image_url} 
                    alt={product.name}
                    loading="lazy"
                />
                {product.discount && (
                    <div className="discount-badge">
                        -{product.discount}%
                    </div>
                )}
            </div>
            <div className="product-info">
                <h3>
                    <Link to={`/products/${product.id}`}>
                        {product.name}
                    </Link>
                </h3>
                <p className="product-description">{product.short_description}</p>
                <div className="product-rating">
                    {'⭐'.repeat(Math.floor(product.rating || 0))}
                </div>
                <div className="product-price">
                    {product.discount ? (
                        <>
                            <span className="original-price">
                                ${product.price.toFixed(2)}
                            </span>
                            <span className="sale-price">
                                ${(product.price * (1 - product.discount / 100)).toFixed(2)}
                            </span>
                        </>
                    ) : (
                        <span className="price">${product.price.toFixed(2)}</span>
                    )}
                </div>
                <button 
                    className="add-to-cart-btn"
                    onClick={handleAddToCart}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}