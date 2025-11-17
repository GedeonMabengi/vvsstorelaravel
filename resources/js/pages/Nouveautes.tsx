import { Head } from '@inertiajs/react';
import Layout from '@/Layouts/Layout';
import ProduitCard from '@/Components/Produit/ProduitCard';

export default function Nouveautes({ produits, auth }) {
  return (
    <Layout title="Accueil" auth={auth}>
      <Head title="Nouveautés" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold mb-8">Nouveautés</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {produits.map((produit) => (
            <ProduitCard key={produit.id} product={produit} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
