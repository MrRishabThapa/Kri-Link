<?php

use App\Http\Controllers\FarmerProductController;
use App\Http\Controllers\ProfileController;
use App\Models\Cooperative;
use App\Models\Product;
use App\Services\TwilioService;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;


Route::get('/products', function () {
    $products = Product::all();
    // dd($products);

    return Inertia::render('ProductPage',
    ["products"=>$products]
);
});

Route::get('/products/{id}', function ($id) {
    $product = Product::find($id);
    
    if (!$product) {
        abort(404);
    }

    $otherProducts = Product::where('id', '!=', $id)->take(3)->get();

    return Inertia::render('ProuctDetials', [
        "product" => $product,
        "otherProducts" => $otherProducts
    ]);
});
Route::get('/about', function () {

 return Inertia::render('About');
    
});
Route::get('/contact', function () {

 return Inertia::render('Contact');
    
});
Route::resource('/farmer_product',FarmerProductController::class);
Route::get('/join-cooperative', function () {
    $cooperatives = Cooperative::select('id', 'name', 'address')->get();
 return Inertia::render('JoinCooperative', ['cooperatives' => $cooperatives]);
    
});

Route::get('/farmer-product', function () {
    return Inertia::render('FarmerProductForm');
});