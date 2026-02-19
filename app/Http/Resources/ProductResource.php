<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'short_description' => $this->short_description,
            'price' => $this->price,
            'discount' => $this->discount,
            'image_url' => $this->image_url,
            'category_id' => $this->category_id,
            'category_name' => $this->category?->name,
            'stock' => $this->stock,
            'rating' => $this->rating,
            'is_featured' => $this->is_featured,
            'created_at' => $this->created_at,
        ];
    }
}