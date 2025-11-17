import { Head, Link } from '@inertiajs/react';
import Layout from '@/Components/Layout/Layout';
import toast, { Toaster } from 'react-hot-toast';

interface FlashSaleIndexProps {
  produits: {
    data: Array<{
      id: number;
      nom: string;
      prix: number;
      description?: string;
      image?: string;
      categorie?: {
        nom: string;
      };
    }>;
    meta?: {
      last_page: number;
    };
    links: Array<{
      url?: string;
      label: string;
      active: boolean;
    }>;
  };
  auth: any;
}

const FlashSaleIndex = ({ produits, auth }: FlashSaleIndexProps) => {
  const addToCart = (productName: string, productPrice: number) => {
    toast.success(
      <div className="text-white">
        <p className="font-bold">Produit ajouté au panier !</p>
        <p>{productName}</p>
        <p>{productPrice} €</p>
      </div>,
      {
        duration: 3000,
        style: {
          background: '#7c3aed', // bg-pixel-purple
          color: '#fff',
          borderRadius: '0.5rem',
          padding: '1rem',
        },
        icon: '🛒',
      }
    );
  };

  return (
    <Layout title="Vente Flash" auth={auth}>
      <Head title="Vente Flash" />
      {/* Toaster pour les notifications */}
      <Toaster position="top-right" />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-2">
            <h1 className="text-4xl md:text-5xl font-heading font-bold">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4B3FCF] to-[#9e6FeF]">
                Vente Flash
              </span>
            </h1>
            <div className="pixel-divider w-32 mx-auto my-6"></div>
            <p className="max-w-2xl mx-auto text-lg">
              Profitez de nos offres exceptionnelles pour un temps limité !
              Des réductions incroyables sur nos meilleurs produits.
            </p>
          </div>
          {/* Compte à rebours */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-4 bg-pixel-purple bg-opacity-10 px-6 py-3 rounded-lg">
              <span className="text-sm font-medium text-pixel-purple">OFFRE EXPIRE DANS:</span>
              <div className="flex space-x-2">
                <div className="bg-white px-3 py-1 rounded-md shadow-sm">
                  <span className="font-bold text-pixel-purple">24</span>
                  <span className="text-xs text-gray-600 ml-1">H</span>
                </div>
                <div className="bg-white px-3 py-1 rounded-md shadow-sm">
                  <span className="font-bold text-pixel-purple">59</span>
                  <span className="text-xs text-gray-600 ml-1">M</span>
                </div>
                <div className="bg-white px-3 py-1 rounded-md shadow-sm">
                  <span className="font-bold text-pixel-purple">59</span>
                  <span className="text-xs text-gray-600 ml-1">S</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Produits Vente Flash */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          {produits && produits.data && produits.data.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {produits.data.map((product) => (
                  <div key={product.id} className="product-card rounded-xl overflow-hidden relative">
                    <div className="new-badge bg-pixel-pink">FLASH SALE</div>
                    <div className="pixel-image-frame relative h-64">
                      <img
                        src={product.image || 'https://images.unsplash.com/photo-1606813907291-e982f01398bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
                        alt={product.nom}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-pixel-purple px-3 py-1 rounded-lg text-sm font-medium text-white">
                        {product.prix} €
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-heading font-bold mb-2">{product.nom}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {product.description || 'Produit en vente flash - offre limitée'}
                      </p>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-pixel-teal font-medium">
                          ★ {product.categorie?.nom || '4.8'}
                        </span>
                        <span className="text-xs text-pixel-pink font-bold bg-pixel-pink bg-opacity-10 px-2 py-1 rounded">
                          -30%
                        </span>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <Link
                          href={route('products.flash-sale.show', product.id)}
                          className="wallet-btn px-4 py-2 rounded-lg font-medium text-white w-full text-center"
                        >
                          Acheter maintenant
                        </Link>
                        <button
                          onClick={() => addToCart(product.nom, product.prix)}
                          className="px-4 py-2 rounded-lg font-medium text-white bg-pixel-purple hover:bg-opacity-90 transition w-full"
                        >
                          Ajouter au panier
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Pagination */}
              {produits.meta && produits.meta.last_page > 1 && (
                <div className="flex justify-center mt-12">
                  <div className="flex space-x-2">
                    {produits.links.map((link, index) => (
                      <Link
                        key={index}
                        href={link.url || '#'}
                        className={`px-4 py-2 rounded-lg font-medium border-2 ${
                          link.active
                            ? 'border-pixel-teal bg-pixel-teal text-white'
                            : 'border-pixel-teal text-pixel-teal hover:bg-pixel-teal hover:bg-opacity-10'
                        } transition`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-gray-600">Aucun produit en vente flash pour le moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-16 bg-gradient-to-r from-pixel-purple to-pixel-pink">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold text-white mb-4">
            Ne ratez pas cette opportunité !
          </h2>
          <p className="text-white text-lg mb-8 max-w-2xl mx-auto">
            Les ventes flash sont limitées dans le temps. Profitez des meilleures offres
            avant qu'elles ne disparaissent.
          </p>
          <button className="wallet-btn px-8 py-3 rounded-lg font-medium text-white text-lg">
            Voir tous les produits en promotion
          </button>
        </div>
      </section>
    </Layout>
  );
};

export default FlashSaleIndex;
