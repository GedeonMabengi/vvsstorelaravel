<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\CatalogueController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PurchaseController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Admin\ProductController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\ProduitController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\BuyingController;
use App\Http\Controllers\SellerController;
use App\Models\Produit;

// acceuill
Route::get('/', [HomeController::class, 'index'])->name('home');

// les nouveaux produits
Route::get('/nouveautes', [ProduitController::class, 'indexNewProducts'])->name('products.new');

// lister les produits par categories
Route::get('/categorie/{slug}', [ProduitController::class, 'parCategorie'])->name('categorie.produits');

// Devenir vendeur
Route::get('become-seller', [SellerController::class, 'indexBecomeSeller'])->name('/become-seller');
Route::post('become-seller', [SellerController::class, 'transformeToSeller'])->name('/become-seller');


Route::middleware(['auth'])->group(function () {
    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/cart/add/{id}', [CartController::class, 'add'])->name('cart.add');
    Route::get('/cart/addToCart/{id}', [CartController::class, 'addToCart'])->name('cart.addToCart');
    Route::post('/cart/remove/{id}', [CartController::class, 'remove'])->name('cart.remove');
    Route::get('/cart/checkout', [CartController::class, 'checkout'])->name('cart.checkout');
    Route::post('/cart/checkout', [CartController::class, 'processCheckout'])->name('cart.processCheckout');
    
    Route::get('/buying/buynow/{id}', [BuyingController::class, 'buyNow'])->name('buy.now');
});

// -------------------------------------------------------------------

// Pour lister tous les produits en vente flash
Route::get('/products/flash-sale', [ProduitController::class, 'indexFlashSale'])->name('products.flash-sale');

// Pour afficher un seul produit (si besoin d'une page dédiée plus complexe)
Route::get('/products/flash-sale/{id}', [ProduitController::class, 'showFlashSale'])->name('products.flash-sale.show');

// Pour lister tous les produits en vedette
Route::get('/products/featured', [ProduitController::class, 'indexFeatured'])->name('products.featured');


Route::get('/apropos', function () {
    return Inertia::render('AboutUs');
});


Route::get('categories', [CatalogueController::class, 'getCategories']);
Route::get('produits', [CatalogueController::class, 'getProduits']);
Route::get('produits/{id}', [CatalogueController::class, 'getProduit']);
Route::get('search', [CatalogueController::class, 'searchProduits']);


Route::get('/produits/{id}', [ProductController::class, 'show'])->name('produits.show');
Route::post('/panier', [PanierController::class, 'ajouter'])->middleware('auth');



Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('adminDashboard', [DashboardController::class, 'index'])->name('adminDashboard');
    Route::get('customers', [CustomerController::class, 'index'])->name('admin.customers');
    Route::get('orders', [OrderController::class, 'index'])->name('admin.orders');
    Route::get('reviews', [ReviewController::class, 'index'])->name('admin.reviews');
    Route::get('settings', [SettingController::class, 'index'])->name('admin.settings');
});

Route::post('/checkout', [\App\Http\Controllers\CheckoutController::class, 'store'])->name('checkout')->middleware('auth');

        Route::get('admin/products', [ProductController::class, 'index'])->name('admin.products');
        Route::post('/admin/products', [ProductController::class, 'store'])->name('admin.products.store');
        Route::get('admin/products/add', [ProductController::class, 'add'])->name('admin.products.add');
        Route::delete('/admin/products/{produit}', [ProductController::class, 'destroy'])->name('admin.products.destroy');
        Route::post('/admin/products/{produit}/update', [ProductController::class, 'update'])->name('admin.products.update');
        Route::get('/admin/products/{produit}/edit', [ProductController::class, 'edit'])->name('admin.products.edit');

        Route::prefix('admin')->middleware(['auth'])->name('admin.')->group(function () {
            Route::resource('categories', CategoryController::class)->except(['show']);
        });



Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});


require __DIR__.'/settings.php';
require __DIR__.'/auth.php';


Route::middleware(['auth:sanctum', 'verified'])->group(function () {
    Route::get('/purchase/{id}', [PurchaseController::class, 'show'])->name('purchase.show');
    Route::post('/purchase/{productId}', [PurchaseController::class, 'purchase'])->name('purchase.purchase');
    Route::get('/purchase/verify/{transaction_id}', [PurchaseController::class, 'verification'])->name('purchase.verify');
    Route::post('/purchase/notify/{transaction_id}', [PurchaseController::class, 'notification'])->name('purchase.notify');
});

Route::middleware(['auth'])->group(function () {
    Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
    Route::get('/checkout/callback/{paiement}', [CheckoutController::class, 'callback'])->name('checkout.callback');
    Route::get('/purchase/verify/{id}', [CheckoutController::class, 'verification'])->name('purchase.verify');
    Route::post('/purchase/notify/{id}', [CheckoutController::class, 'notification'])->name('purchase.notify');
    Route::post('/checkout/notify/{id}', [CheckoutController::class, 'notification'])->name('checkout.notification');
});


Route::get('/commande/{id}', [CommandeController::class, 'show'])->name('commande.show');
Route::get('/commande/verifier/{transaction_id}', [CommandeController::class, 'verifierPaiement'])->name('commande.verifier');
Route::post('/commande/notifier/{transaction_id}', [CommandeController::class, 'notificationPaiement'])->name('commande.notifier');


Route::get('/buying/{id}', [BuyingController::class, 'show'])->name('buying.show');