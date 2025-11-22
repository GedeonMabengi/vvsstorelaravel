import React from 'react';
import { Link } from '@inertiajs/react';

interface Product {
  id: number;
  nom: string;
  prix: number;
  description: string;
  image: string;
  categorie: string;
}

interface ProduitCardProps {
  product: Product;
}

const ProduitCard = ({ product }: ProduitCardProps) => {

  // console.log(product)
  return (
    <div className="product-card rounded-xl overflow-hidden">
      {/* Zone cliquable pour voir les détails du produit */}
      <Link
        href={`/produits/${product.id}`}
        className="block"
      >
        <div className="pixel-image-frame relative h-64">
          <img src={product.image} alt={product.nom} className="w-full h-full object-cover" />
          <div className="absolute top-4 right-4 bg-pixel-purple px-3 py-1 rounded-lg text-sm font-medium">
            {product.prix} FC
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-heading font-bold mb-2">{product.nom}</h3>
          <p className="text-gray-600 text-sm mb-4">{product.description}</p>
          <div className="flex justify-between items-center mb-4">
            <span className="text-pixel-teal font-medium">{product.categorie?.nom}</span>
          </div>
        </div>
      </Link>

      {/* Boutons d'action (hors zone cliquable de la carte) */}
      <div className="p-6 pt-0">
        <div className="flex flex-col space-y-2">
          {/* Bouton "Acheter maintenant" → route `/buying/buynow/${product.id}` */}
          <Link
            href={`/buying/buynow/${product.id}`}
            className="wallet-btn px-4 py-2 rounded-lg font-medium text-white w-full text-center"
            onClick={(e) => e.stopPropagation()}
          >
            Acheter maintenant
          </Link>

          {/* Bouton "Ajouter au panier" → route `/cart/add/${product.id}` */}
          <Link
            href={`/cart/add/${product.id}`}
            className="px-4 py-2 rounded-lg font-medium text-white bg-pixel-purple hover:bg-opacity-90 transition w-full text-center"
            onClick={(e) => e.stopPropagation()}
            method='post'
          >
            Ajouter au panier
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProduitCard;
