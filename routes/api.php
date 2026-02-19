<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\UsersController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CategoryController;


Route::Post('/register',[UsersController::class,"register"]);
Route::Post('/login',[UsersController::class,"login"]);

Route::prefix('products')->group(function () {
    Route::get('/', [ProductController::class, 'index']);
    Route::get('/featured', [ProductController::class, 'featured']);
    Route::get('/{id}', [ProductController::class, 'show']);
});

Route::prefix('categories')->group(function () {
    Route::get('/', [CategoryController::class, 'index']);
    Route::get('/{id}', [CategoryController::class, 'show']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [UsersController::class, 'logout']);
    Route::get('/me', fn(Request $r) => $r->user());

    Route::get('/profile',[UsersController::class,"getProfile"]);
    Route::post('/user-profile',[UsersController::class,"updateProfile"]);
    Route::get('/user-details',[UsersController::class,"userDetails"]);
    Route::get('/products',[ProductsController::class,"index"]);
    Route::post('/add-products',[ProductsController::class,"store"]);
    Route::put('/edit-products/{id}',[ProductsController::class,"update"]);

    Route::get('/products/{productId}/comments', [ProductCommentController::class, 'index']);
    Route::post('/products/comments', [ProductCommentController::class, 'store']);
    Route::get('/products/comments/{id}', [ProductCommentController::class, 'show']);
    Route::put('/products/comments/{id}', [ProductCommentController::class, 'update']);
    Route::delete('/products/comments/{id}', [ProductCommentController::class, 'destroy']);
    Route::get('/category',[CategoriesController::class,"index"]);
    Route::post('/add-category',[CategoriesController::class,"store"]);

    Route::get('/edit-category/{id}',[CategoriesController::class,"update"]);


    
});

 