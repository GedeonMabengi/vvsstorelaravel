<?php

namespace App\Http\Controllers;

use App\Models\Categorie;
use App\Models\Produit;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProduitController extends Controller
{
    public function parCategorie($slug)
    {
        // On cherche la catégorie par son nom (slug ou nom propre)
        $categorie = Categorie::where('nom', $slug)->firstOrFail();
        
        $categoryImage = $categorie->image ? asset('storage/' . $categorie->image) : null;;
        
        // On récupère les produits liés, paginés

        $ProductsByCategory = $categorie->produits()->paginate(6); // 6 produits par page

        foreach ($ProductsByCategory as $produit) {
            $produit->image = $produit->image ? asset('storage/' . $produit->image) : null;
        }

        return Inertia::render('ProductsByCategory', [
            'categorie' => $categorie,
            'ProductsByCategory' => $ProductsByCategory,
            'categoryName'=>$slug,
            'categoryImage'=>$categoryImage
        ]);
    }

    public function indexFlashSale()
    {
        // Récupère tous les produits en vente flash (is_featured = true)
        $produits = Produit::where('is_featured', true)
                          ->with('categorie') // Charge la relation categorie
                          ->paginate(12); // 12 produits par page pour la vente flash

        foreach($produits as $produit){
            // dd($product->image);
            // feat
            $produit->image = $produit->image ? asset('storage/' . $produit->image) : null;
        }

        return Inertia::render('FlashSale/Index', [
            'produits' => $produits,
            'title' => 'Vente Flash'
        ]);
    }

    public function indexFeatured()
    {
        // Récupère tous les produits en vedette (is_featured = true)
        $produits = Produit::where('is_featured', true)
                          ->with('categorie') // Charge la relation categorie
                          ->paginate(12); // 12 produits par page pour la vente flash

        foreach($produits as $produit){
            // dd($product->image);
            // feat
            $produit->image = $produit->image ? asset('storage/' . $produit->image) : null;
        }

        return Inertia::render('Featured/Index', [
            'produits' => $produits,
            'title' => 'Produits en Vedette'
        ]);
    }

    public function showFlashSale($id)
    {
        // Trouve le produit et vérifie qu'il est bien en vente flash
        $produit = Produit::where('id', $id)
                         ->where('is_featured', true)
                         ->with(['categorie', 'images']) // Charge les relations
                         ->firstOrFail();

        return Inertia::render('FlashSale/Show', [
            'produit' => $produit,
            'title' => $produit->nom
        ]);
    }

    public function indexNewProducts()
    {
        $produits = Produit::where('is_featured', true)
            ->with('categorie')
            ->latest() // Tri par date de création (created_at)
            ->take(8)
            ->get();

        foreach ($produits as $produit) {
            $produit->image = $produit->image ? asset('storage/' . $produit->image) : null;
        }

        return Inertia::render('Nouveautes', [
            'produits' => $produits
        ]);
    }

}





// namespace App\Http\Controllers;

// use App\Models\Categorie;
// use Illuminate\Http\Request;
// use Inertia\Inertia;

// class ProduitController extends Controller
// {
//     public function parCategorie($slug)
//     {
//         // On cherche la catégorie par son nom (slug ou nom propre)
//         $categorie = Categorie::where('nom', $slug)->firstOrFail();

//         // On récupère les produits liés, paginés
//         $produits = $categorie->produits()->paginate(6); // 6 produits par page

//         return Inertia::render('ProduitsParCategorie', [
//             'categorie' => $categorie,
//             'produits' => $produits,
//         ]);
//     }
// }
