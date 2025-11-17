<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Commande;
use App\Models\Details_Commande;
use App\Models\Produit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class BuyingController extends Controller
{
    /**
     * Affiche la page de confirmation pour un achat immédiat.
     */
    public function showBuyNow($productId)
{
    $product = Produit::findOrFail($productId);

    // Génère l'URL complète de l'image si elle existe
    if ($product->image) {
        $product->image = asset('storage/images/' . $product->image);
    } else {
        $product->image = null;
    }

    return Inertia::render('Buying/BuyNow', [
        'product' => $product
    ]);
}


    /**
     * Traite l'achat immédiat d'un produit.
     * Utilise les champs existants dans la table `commandes` :
     * - user_id
     * - date
     * - statut
     */
    public function buyNow(Request $request, $productId)
    {
        $user = Auth::user();
        $product = Produit::findOrFail($productId);

        // Création de la commande avec les champs existants
        $commande = new Commande();
        $commande->user_id = $user->id;
        $commande->date = now();
        $commande->statut = 'en_attente'; // Statut initial
        $commande->save();

        // Ajout des détails de la commande
        Details_commande::create([
            'commande_id' => $commande->id,
            'produit_id' => $product->id,
            'quantite' => 1, // Quantité fixe pour un achat immédiat
            'prix_unitaire' => $product->prix,
        ]);

        // Redirection vers CinetPay (ou autre service de paiement)
        // Ici, on simule une redirection vers une page de paiement fictive
        // Remplace par ton intégration réelle avec CinetPay si nécessaire
        return redirect()->route('buying.show', $commande->id)
                         ->with('success', 'Commande créée avec succès. Redirection vers le paiement...');
    }

    /**
     * Ajoute un produit au panier.
     * Utilise la table `carts` (supposée existante).
     */
    public function addToCart(Request $request, $productId)
    {
        $user = Auth::user();
        $product = Produit::findOrFail($productId);

        // Vérifie si le produit est déjà dans le panier
        $cartItem = Cart::where('user_id', $user->id)
                       ->where('produit_id', $productId)
                       ->first();

        if ($cartItem) {
            // Incrémente la quantité si le produit est déjà dans le panier
            $cartItem->increment('quantite');
        } else {
            // Crée un nouvel élément dans le panier
            Cart::create([
                'user_id' => $user->id,
                'produit_id' => $productId,
                'quantite' => 1,
                'prix_unitaire' => $product->prix,
            ]);
        }

        return redirect()->route('cart.index')->with('success', 'Produit ajouté au panier avec succès !');
    }

    /**
     * Affiche les détails d'une commande.
     */
    public function show($id)
    {
        $commande = Commande::with(['details.produit', 'user'])->findOrFail($id);
        return Inertia::render('Buying/Show', [
            'commande' => $commande
        ]);
    }

    /**
     * Met à jour le statut de la commande après paiement.
     * Exemple : Après un retour de CinetPay ou un webhook.
     */
    public function updateStatus(Request $request, $commandeId)
    {
        $commande = Commande::findOrFail($commandeId);

        // Mise à jour du statut (exemple : après un paiement réussi)
        $commande->statut = 'payée'; // ou 'échouée' selon le cas
        $commande->save();

        return redirect()->route('buying.show', $commande->id)
                         ->with('success', 'Statut de la commande mis à jour.');
    }
}
