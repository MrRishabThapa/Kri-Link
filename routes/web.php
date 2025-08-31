<?php

use App\Http\Controllers\BidController;
use App\Http\Controllers\CooperativeController;
use App\Http\Controllers\CooperativeUserController;
use App\Http\Controllers\FarmerProductController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Middleware\CheckUserRole;
use App\Models\FarmerProduct;
use App\Models\Product;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    $Products = Product::take(3)->get();
    // dd($Products);
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        "products" => $Products

    ]);
});


Route::middleware(['auth', 'verified', CheckUserRole::class])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard');
    })->name('dashboard');

    Route::resource('/cooperative', CooperativeController::class);
    Route::resource('/cooperative-user', CooperativeController::class);
    Route::resource('/product', ProductController::class);
    Route::resource('/bid', BidController::class);
    Route::resource('/pick-up', FarmerProductController::class);
});

Route::get('/user-dashboard', function () {
    return Inertia::render('UserDashboard/UserDashboard');
})->name('userdashboard');
Route::get('/detectcrop', function () {
    return Inertia::render('DetectCrop');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::resource('/place_bid', BidController::class);

require __DIR__ . '/auth.php';
require __DIR__ . '/frontend.php';
