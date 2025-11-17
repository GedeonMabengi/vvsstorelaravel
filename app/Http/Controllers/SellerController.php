<?php

namespace App\Http\Controllers;

use App\Models\Produit;
use App\Models\Categorie;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Gate;
use Illuminate\Http\RedirectResponse;

class SellerController extends Controller
{
    public function indexBecomeSeller()
    {
        return Inertia::render('BeCommePartener');
    }

    public function transformeToSeller(Request $request): RedirectResponse
    {
        // Vérifier si l'utilisateur est connecté
        if (!Auth::check()) {
            return redirect()->route('login')->with([
                'flash' => [
                    'type' => 'error',
                    'message' => 'Vous devez vous connecter d\'abord ou bien avoir d\'abord un compte pour devenir vendeur.'
                ]
            ]);
        }

        $user = Auth::user();

        // Vérifier si l'utilisateur a déjà le rôle vendeur
        if ($user->hasRole('vendeur')) {
            return redirect()->route('vendeur.dashboard')->with([
                'flash' => [
                    'type' => 'info',
                    'message' => 'Vous êtes déjà un vendeur !'
                ]
            ]);
        }

        try {
            // Assigner le rôle de vendeur
            $user->assignRole('vendeur');

            return redirect()->route('vendeur.dashboard')->with([
                'flash' => [
                    'type' => 'success',
                    'message' => 'Vous êtes maintenant un vendeur !'
                ]
            ]);
        } catch (\Exception $e) {
            return redirect()->back()->with([
                'flash' => [
                    'type' => 'error',
                    'message' => 'Une erreur est survenue. Veuillez réessayer.'
                ]
            ]);
        }
    }
}