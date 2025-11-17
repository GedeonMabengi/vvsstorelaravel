import React from 'react';
import { Head, Link } from '@inertiajs/react';
import Layout from '@/Components/Layout/Layout';


const BuyShow = ({ auth, commande }) => {

  console.log('BuyNow product:', commande)
  
  return (
    <Layout auth={auth}>
      <Head title={`Commande #${commande.id}`} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-800">
                Commande #{commande.id}
              </h1>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  commande.statut === 'payée'
                    ? 'bg-green-100 text-green-800'
                    : commande.statut === 'échouée'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {commande.statut}
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">Informations client</h2>
              <p className="text-gray-600">{commande.user.name}</p>
              <p className="text-gray-600">{commande.user.email}</p>
            </div>

            <div className="border-t border-gray-200 pt-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Produits commandés</h2>
              {commande.details.map((detail) => (
                <div key={detail.id} className="flex items-center mb-4 pb-4 border-b border-gray-100 last:border-b-0">
                  <img
                    src={detail.produit.image || 'https://via.placeholder.com/100'}
                    alt={detail.produit.nom}
                    className="w-16 h-16 object-cover rounded-lg mr-4"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800">{detail.produit.nom}</h3>
                    <p className="text-gray-600 text-sm">{detail.produit.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{detail.quantite} × {detail.prix_unitaire} FC</p>
                    <p className="font-bold text-pixel-purple">
                      {(detail.quantite * detail.prix_unitaire).toFixed(2)} FC
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-6 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">Date de la commande</h2>
                <p className="text-gray-600">
                  {new Date(commande.date).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              <Link
                href={route('home')}
                className="px-4 py-2 bg-pixel-purple text-white rounded-lg hover:bg-opacity-90 transition"
              >
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BuyShow;
