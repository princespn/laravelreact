import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import ProductFilters from '../components/ProductFilters';

export default function ProductList() {
    const [searchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [filters, setFilters] = useState({
        category: searchParams.get('category') || null,
        search: searchParams.get('search') || '',
        sortBy: 'latest',
        priceRange: [0, 1000],
    });
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchProducts();
    }, [filters, currentPage]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const params = new URLSearchParams({
                page: currentPage,
                limit: 12,
                sort: filters.sortBy,
                ...(filters.category && { category: filters.category }),
                ...(filters.search && { search: filters.search }),
                price_min: filters.priceRange[0],
                price_max: filters.priceRange[1],
            });

            const response = await fetch(`/api/products?${params}`);
            const data = await response.json();
            setProducts(data.data);
            setTotalPages(data.meta.last_page);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
        setCurrentPage(1);
    };

    return (
        <div className="product-list-page">
            <h1>Products</h1>
            <div className="product-list-container">
                <ProductFilters 
                    filters={filters} 
                    onFilterChange={handleFilterChange}
                />
                <div className="products-section">
                    <ProductGrid products={products} loading={loading} />
                    <div className="pagination">
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button
                                key={i + 1}
                                className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
                                onClick={() => setCurrentPage(i + 1)}
                            >
                                {i + 1}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}