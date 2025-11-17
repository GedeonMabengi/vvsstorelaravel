import { Head, Link } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import toast, { Toaster } from 'react-hot-toast';

const FeaturedProductsIndex = ({ produits, auth }: FuturedProductsIndexProps) => {

    const addToCart = (nom, prix) => toast(`L'article ${nom} de ${prix}FC ajouté au panier`, {
  duration: 5000,
  position: 'top-center',

  // Styling
  style: {},
  className: '',

  // Custom Icon
  icon: '👏',

  // Change colors of success/error/loading icon
  iconTheme: {
    primary: '#000',
    secondary: '#fff',
  },

  // Aria
  ariaProps: {
    role: 'status',
    'aria-live': 'polite',
  },

  // Additional Configuration
  removeDelay: 1000,

  // Toaster instance
  toasterId: 'default',
});

  return (
    <Layout title="Produits en Vedette" auth={auth}>
      <Head title="Produits en Vedette" />
      {/* Toaster pour les notifications */}
      <Toaster position="top-right" />

    {/* Hero Section */}
    <section className="relative overflow-hidden py-6">
        <div className="container mx-auto px-4">
            <div className="text-center mb-2">
                <h1 className="text-4xl md:text-5xl font-heading font-bold mb-2">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4B3FCF] to-[#9e6FeF]">Meilleures Ventes</span>
                </h1>
                <div className="pixel-divider w-32 mx-auto my-0"></div>
                <p className="max-w-2xl mx-auto text-lg">
                    Découvrez les produits les plus populaires de notre boutique, plébiscités par nos clients pour leur qualité et leur rapport qualité-prix.
                </p>
            </div>
        </div>
    </section>
      
    {/* Section Filtres */}
    <section className="py-2">
        <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4 mb-8">
                <button className="px-2 py-2 rounded-lg font-medium text-[#4B3FCF] border-2 border-[#4B3FCF] hover:bg-pixel-teal hover:bg-opacity-10 transition">
                    Tous
                </button>
                <button className="px-2 py-2 rounded-lg font-medium text-[#1C1C1C] border-2 border-pixel-teal hover:bg-pixel-teal hover:bg-opacity-10 transition">
                    Électronique
                </button>
                <button className="px-2 py-2 rounded-lg font-medium text-[#1C1C1C] border-2 border-pixel-teal hover:bg-pixel-teal hover:bg-opacity-10 transition">
                    Mode
                </button>
                <button className="px-2 py-2 rounded-lg font-medium text-[#1C1C1C] border-2 border-pixel-teal hover:bg-pixel-teal hover:bg-opacity-10 transition">
                    Maison & Décoration
                </button>
                <button className="px-2 py-2 rounded-lg font-medium text-[#1C1C1C] border-2 border-pixel-teal hover:bg-pixel-teal hover:bg-opacity-10 transition">
                    Beauté
                </button>
            </div>
        </div>
    </section>
    {/* Section Produits Best-Sellers */}
    <section className="py-2">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                {produits.data.map((product) => (
  <div key={product.id} className="product-card rounded-xl overflow-hidden relative">
    {/* Badge BEST-SELLER (décommenté si besoin) */}
    {/* <div className="best-seller-badge">BEST-SELLER</div> */}
    
    <div className="pixel-image-frame relative h-64">
      <img src={product.image} alt="Smartphone X-Pro" className="w-full h-full object-cover"/>
      
      {/* Prix en haut à droite */}
      <div className="absolute top-4 right-4 bg-pixel-purple px-3 py-1 rounded-lg text-sm font-medium text-white">
        {product.prix} FC
      </div>
      
      {/* Icône panier en bas à droite de l'image */}
      <button 
        onClick={() => addToCart(product.nom, product.prix)}
        className="absolute bottom-4 right-4 bg-pixel-purple hover:bg-opacity-90 transition p-3 rounded-full shadow-lg"
        aria-label="Ajouter au panier"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </button>
    </div>
    
    <div className="p-6">
      <h3 className="text-xl font-heading font-bold mb-2">{product.nom}</h3>
      <p className="text-gray-600 text-sm mb-4">{product.description}</p>
      
      <div className="flex justify-between items-center mb-4">
        <span className="text-pixel-teal font-medium">{product.categori}</span>
      </div>
      
      <div className="mb-4">
        <div className="popularity-bar">
          <div className="popularity-fill w-11/12"></div>
        </div>
        <p className="text-xs text-gray-500 mt-1">128 ventes ce mois</p>
      </div>
      
      <div className="flex flex-col space-y-2">
        <a href="#" className="wallet-btn px-4 py-2 rounded-lg font-medium text-white w-full text-center">
          Acheter maintenant
        </a>
        {/* Nouveau bouton "Voir le produit" */}
        <Link href={`/produits/${product.id}`} className="px-4 py-2 block text-center rounded-lg font-medium text-white bg-pixel-purple transition w-full">
          Voir le produit
        </Link>
      </div>
    </div>
  </div>
))}
            </div>
        </div>
    </section>
      

    </Layout>
  );
};

export default FeaturedProductsIndex;
