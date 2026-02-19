import React from 'react';
import { Link } from 'react-router-dom';

export default function CategoryNav({ categories }) {
    return (
        <nav className="category-nav">
            <div className="category-container">
                <Link to="/products" className="category-item active">
                    All Products
                </Link>
                {categories.map((category) => (
                    <Link
                        key={category.id}
                        to={`/products?category=${category.slug}`}
                        className="category-item"
                    >
                        {category.name}
                    </Link>
                ))}
            </div>
        </nav>
    );
}