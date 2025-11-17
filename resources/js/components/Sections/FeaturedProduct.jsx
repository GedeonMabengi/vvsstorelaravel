import ProduitCard from "../Produit/ProduitCard";

const FeaturedProducts = ({ products }) => { // ✅ minuscule

  return (
    <section className="py-16 bg-opacity-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-2">Nos Produits</h2>
            <p className="">Découvrez nos best-sellers et nouveautés</p>
          </div>
          <div>
            <button className="px-6 py-2 rounded-lg font-medium border-2 border-[#4B3FCF] hover:bg-pixel-teal hover:bg-opacity-10 transition">
              Voir tous les produits
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products?.length > 0 ? (
            products.map((product) => <ProduitCard key={product.id} product={product} />)
            ) : (
            <p className="text-center text-gray-500">Aucun produit trouvé.</p>
        )}

        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
