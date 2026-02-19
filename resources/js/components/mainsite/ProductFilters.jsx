import React, { useState, useEffect } from 'react';

export default function ProductFilters({ filters, onFilterChange }) {
    const [categories, setCategories] = useState([]);
    const [localFilters, setLocalFilters] = useState(filters);

    useEffect(() => {
        fetchCategories();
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

    const handleCategoryChange = (categoryId) => {
        const newFilters = {
            ...localFilters,
            category: categoryId,
        };
        setLocalFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleSortChange = (sortBy) => {
        const newFilters = {
            ...localFilters,
            sortBy,
        };
        setLocalFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handlePriceChange = (e) => {
        const newFilters = {
            ...localFilters,
            priceRange: [0, parseInt(e.target.value)],
        };
        setLocalFilters(newFilters);
        onFilterChange(newFilters);
    };

    return (
        <aside className="product-filters">
            <div className="filter-section">
                <h3>Sort By</h3>
                <select value={localFilters.sortBy} onChange={(e) => handleSortChange(e.target.value)}>
                    <option value="latest">Latest</option>
                    <option value="price_low">Price: Low to High</option>
                    <option value="price_high">Price: High to Low</option>
                    <option value="popular">Most Popular</option>
                </select>
            </div>

            <div className="filter-section">
                <h3>Categories</h3>
                {categories.map((category) => (
                    <label key={category.id} className="category-checkbox">
                        <input
                            type="checkbox"
                            checked={localFilters.category === category.id}
                            onChange={() => handleCategoryChange(category.id)}
                        />
                        {category.name}
                    </label>
                ))}
            </div>

            <div className="filter-section">
                <h3>Price Range</h3>
                <input
                    type="range"
                    min="0"
                    max="1000"
                    step="10"
                    value={localFilters.priceRange[1]}
                    onChange={handlePriceChange}
                    className="price-slider"
                />
                <div className="price-display">
                    Max: ${localFilters.priceRange[1]}
                </div>
            </div>
        </aside>
    );
}