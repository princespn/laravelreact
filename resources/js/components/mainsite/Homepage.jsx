import React, { useState, useEffect } from 'react';
import HeroSection from '../mainsite/HeroSection';
import CategoryNav from '../mainsite/CategoryNav';
import SearchBar from '../mainsite/SearchBar';
import ProductGrid from '../mainsite/ProductGrid';

export default function Homepage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCategories();
        fetchFeaturedProducts();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await fetch('/api/categories');
            const data = await response.json();
            setCategories(data.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const fetchFeaturedProducts = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/products/featured?limit=12');
            const data = await response.json();
            setProducts(data.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="homepage">
            <HeroSection />
            <CategoryNav categories={categories} />
            <SearchBar />
            <section className="featured-section">
                <h2>Featured Products</h2>
                <ProductGrid products={products} loading={loading} />
            </section>
        </div>
    );
}