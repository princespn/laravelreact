<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        // Create categories
        $electronics = Category::create([
            'name' => 'Electronics',
            'slug' => 'electronics',
            'description' => 'Electronic devices and gadgets',
        ]);

        $clothing = Category::create([
            'name' => 'Clothing',
            'slug' => 'clothing',
            'description' => 'Men and women clothing',
        ]);

        $home = Category::create([
            'name' => 'Home & Garden',
            'slug' => 'home-garden',
            'description' => 'Home and garden products',
        ]);

        // Create sample products
        $products = [
            [
                'name' => 'Wireless Headphones',
                'slug' => 'wireless-headphones',
                'description' => 'Premium wireless headphones with noise cancellation',
                'short_description' => 'High-quality sound with noise cancellation',
                'price' => 149.99,
                'discount' => 15,
                'category_id' => $electronics->id,
                'stock' => 50,
                'rating' => 4.5,
                'is_featured' => true,
            ],
            [
                'name' => 'Smart Watch',
                'slug' => 'smart-watch',
                'description' => 'Advanced smartwatch with health tracking',
                'short_description' => 'Track your health and fitness',
                'price' => 299.99,
                'discount' => 10,
                'category_id' => $electronics->id,
                'stock' => 30,
                'rating' => 4.2,
                'is_featured' => true,
            ],
            [
                'name' => 'Cotton T-Shirt',
                'slug' => 'cotton-tshirt',
                'description' => 'Comfortable 100% cotton t-shirt',
                'short_description' => 'Comfortable and durable',
                'price' => 29.99,
                'discount' => 20,
                'category_id' => $clothing->id,
                'stock' => 100,
                'rating' => 4.0,
                'is_featured' => false,
            ],
            [
                'name' => 'Desk Lamp',
                'slug' => 'desk-lamp',
                'description' => 'LED desk lamp with adjustable brightness',
                'short_description' => 'Modern LED desk lamp',
                'price' => 49.99,
                'discount' => 5,
                'category_id' => $home->id,
                'stock' => 75,
                'rating' => 4.3,
                'is_featured' => true,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}