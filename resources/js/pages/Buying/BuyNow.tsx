import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import Layout from '@/Components/Layout/Layout';

const BuyNow = ({ auth, product }) => {
  const { post } = useForm();

  const handleBuyNow = () => {
    post(route('buying.now', product.id));
  };

      console.log('BuyNow product:', product)
      
  return (


    <Layout auth={auth}>
      <Head title={`Achat immédiat : ${product.nom}`} />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Confirmation d'achat immédiat</h1>

            <div className="flex flex-col md:flex-row mb-6">
              <div className="md:w-1/3 mb-4 md:mb-0">
                <img
                  src={product.image || 'https://via.placeholder.com/300'}
                  alt={product.nom}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/300';
                  }}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="md:w-2/3 md:pl-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{product.nom}</h2>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <p className="text-2xl font-bold text-pixel-purple">
                  {product.prix.toLocaleString('fr-FR')} FC
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Résumé de la commande</h3>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Produit</span>
                <span className="font-medium">{product.nom}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Prix unitaire</span>
                <span className="font-medium">{product.prix.toLocaleString('fr-FR')} FC</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Quantité</span>
                <span className="font-medium">1</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-4">
                <span className="text-gray-800">Total à payer</span>
                <span className="text-pixel-purple">{product.prix.toLocaleString('fr-FR')} FC</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row justify-between space-y-4 sm:space-y-0">
              <Link
                href={route('home')}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition text-center"
              >
                Annuler et retourner à l'accueil
              </Link>
              <button
                onClick={handleBuyNow}
                className="px-6 py-3 bg-pixel-purple text-white rounded-lg hover:bg-opacity-90 transition font-medium text-center"
              >
                Confirmer et payer {product.prix.toLocaleString('fr-FR')} FC
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BuyNow;
