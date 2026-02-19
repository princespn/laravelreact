<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Http\Resources\ProductResource;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::query();

        // Search functionality
        if ($request->has('search')) {
            $query->search($request->input('search'));
        }

        // Filter by category
        if ($request->has('category')) {
            $query->byCategory($request->input('category'));
        }

        // Filter by price range
        if ($request->has('price_min') && $request->has('price_max')) {
            $query->byPriceRange(
                $request->input('price_min'),
                $request->input('price_max')
            );
        }

        // Sorting
        $sortBy = $request->input('sort', 'latest');
        match ($sortBy) {
            'price_low' => $query->orderBy('price', 'asc'),
            'price_high' => $query->orderBy('price', 'desc'),
            'popular' => $query->orderBy('rating', 'desc'),
            default => $query->latest(),
        };

        // Pagination
        $limit = $request->input('limit', 12);
        $products = $query->paginate($limit);

        return response()->json([
            'data' => ProductResource::collection($products->items()),
            'meta' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
            ],
        ]);
    }

    public function featured(Request $request)
    {
        $limit = $request->input('limit', 12);
        $products = Product::featured()
            ->latest()
            ->limit($limit)
            ->get();

        return response()->json([
            'data' => ProductResource::collection($products),
        ]);
    }

    public function show($id)
    {
        $product = Product::findOrFail($id);
        return response()->json([
            'data' => new ProductResource($product),
        ]);
    }
}