import Layout from '@/layouts/Layout';
import ProduitCard from '@/components/Produit/ProduitCard';
import { Link } from '@inertiajs/react'

const ProduitsParCategorie = ({ ProductsByCategory, auth, categoryName, categoryImage }) => {

  console.log('l\'image de la categories',categoryImage)
  return (
    <Layout title="Accueil" auth={auth}>
      {/* Barre de navigation */}

      {/* Fil d'Ariane */}
      
{/* <!-- Bannière de catégorie --> */}
    <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-pixel-purple to-pixel-blue opacity-80"></div>
            <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-pixel-teal rounded-full mix-blend-soft-light filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-pixel-pink rounded-full mix-blend-soft-light filter blur-3xl opacity-30"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-12 md:mb-0">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                        Découvrez nos <br/>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-pixel-teal to-pixel-pink">Produits de {categoryName}</span>
                    </h1>
                </div>
                <div className="md:w-1/2 flex justify-center">
                    <div className="pixel-image-frame pixel-border w-full max-w-md">
                        <img src={categoryImage}
                             alt="Électronique" className="w-full h-48 rounded-3xl border-2 border-pixel-teal object-cover"/>
                    </div>
                </div>
            </div>
        </div>
    </section>

      {/* Produits de la catégorie (section ancrée) */}
    <section id="produits" className="py-16 bg-pixel-grayXXXXX bg-opacity-20">
        <div className="container mx-auto px-4">
            
            {/* <!-- Filtres et tri --> */}
            <div className="flex flex-col lg:flex-row gap-6 mb-12">
                {/* <!-- <div class="lg:w-1/4"> 
                    <div class="pixel-border rounded-lg p-6 bg-pixel-gray bg-opacity-40">
                        <h2 class="text-xl font-heading font-bold mb-6">Filtres</h2>
                        <div class="space-y-6">
                            <div>
                                <h3 class="font-heading font-bold mb-3">Sous-catégories</h3>
                                <div class="space-y-2">
                                    <div class="flex items-center">
                                        <input id="subcategory-smartphones" type="checkbox" class="rounded focus:ring-pixel-teal h-4 w-4 text-pixel-teal">
                                        <label for="subcategory-smartphones" class="ml-2 text-sm font-medium text-gray-300">Smartphones</label>
                                    </div>
                                    <div class="flex items-center">
                                        <input id="subcategory-casques" type="checkbox" class="rounded focus:ring-pixel-teal h-4 w-4 text-pixel-teal">
                                        <label for="subcategory-casques" class="ml-2 text-sm font-medium text-gray-300">Casques Audio</label>
                                    </div>
                                    <div class="flex items-center">
                                        <input id="subcategory-ordinateurs" type="checkbox" class="rounded focus:ring-pixel-teal h-4 w-4 text-pixel-teal">
                                        <label for="subcategory-ordinateurs" class="ml-2 text-sm font-medium text-gray-300">Ordinateurs</label>
                                    </div>
                                    <div class="flex items-center">
                                        <input id="subcategory-accessoires" type="checkbox" class="rounded focus:ring-pixel-teal h-4 w-4 text-pixel-teal">
                                        <label for="subcategory-accessoires" class="ml-2 text-sm font-medium text-gray-300">Accessoires</label>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h3 class="font-heading font-bold mb-3">Prix</h3>
                                <div class="space-y-2">
                                    <div class="flex items-center">
                                        <input id="price-0-200" type="checkbox" class="rounded focus:ring-pixel-teal h-4 w-4 text-pixel-teal">
                                        <label for="price-0-200" class="ml-2 text-sm font-medium text-gray-300">0 € - 200 €</label>
                                    </div>
                                    <div class="flex items-center">
                                        <input id="price-200-500" type="checkbox" class="rounded focus:ring-pixel-teal h-4 w-4 text-pixel-teal">
                                        <label for="price-200-500" class="ml-2 text-sm font-medium text-gray-300">200 € - 500 €</label>
                                    </div>
                                    <div class="flex items-center">
                                        <input id="price-500-1000" type="checkbox" class="rounded focus:ring-pixel-teal h-4 w-4 text-pixel-teal">
                                        <label for="price-500-1000" class="ml-2 text-sm font-medium text-gray-300">500 € - 1000 €</label>
                                    </div>
                                    <div class="flex items-center">
                                        <input id="price-1000-plus" type="checkbox" class="rounded focus:ring-pixel-teal h-4 w-4 text-pixel-teal">
                                        <label for="price-1000-plus" class="ml-2 text-sm font-medium text-gray-300">1000 € et plus</label>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h3 class="font-heading font-bold mb-3">Notes</h3>
                                <div class="space-y-2">
                                    <div class="flex items-center">
                                        <input id="rating-4" type="checkbox" class="rounded focus:ring-pixel-teal h-4 w-4 text-pixel-teal">
                                        <label for="rating-4" class="ml-2 text-sm font-medium text-gray-300 flex items-center">
                                            <svg class="w-3 h-3 text-pixel-teal mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                                            4 étoiles et plus
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> -->*/}

                <div className="lg:w-3/4">
                    {/* <div class="flex flex-col sm:flex-row justify-between items-center mb-6">
                        <div class="flex items-center space-x-4">
                            <span class="text-gray-600">Trier par :</span>
                            <select class="px-4 py-2 rounded-lg bg-pixel-grayXXXX bg-opacity-60 border border-pixel-teal focus:outline-none focus:ring-2 focus:ring-pixel-pink">
                                <option>Popularité</option>
                                <option>Prix (croissant)</option>
                                <option>Prix (décroissant)</option>
                                <option>Meilleures notes</option>
                                <option>Nouveautés</option>
                            </select>
                        </div>
                        <div class="text-gray-600 mt-4 sm:mt-0">
                            12 produits trouvés
                        </div>
                    </div> */}

                    {/* <!-- Grille de produits --> */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Listage des produits de la categorie {categoryName} */}

                        {ProductsByCategory.data?.length > 0 ? (
                          ProductsByCategory.data.map((product) => <ProduitCard key={product.id} product={product} />)
                            ) : (
                                  <p className="text-center text-gray-500">Aucun produit trouvé.</p>
                          )
                        }
                    </div>

                    {/* <!-- Pagination --> */}
                    <div className="flex justify-center mt-12">
                        <nav className="inline-flex rounded-lg shadow">
                          {ProductsByCategory.links.map((link, index) => (
                            link.url && (
                            <Link
                            key={`page-${index}`}
                            href={link.url}
                            className={`
                            px-4 py-2 border border-pixel-teal transition
                            ${index === 0 ? 'rounded-l-lg' : ''}
                            ${index === ProductsByCategory.links.length - 1 ? 'rounded-r-lg' : ''}
                            ${link.active 
                            ? 'bg-pixel-purple text-white hover:bg-opacity-90' 
                            : 'bg-pixel-gray bg-opacity-60 text-gray-300 hover:bg-opacity-80'
                            }
                            `}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                            )
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </section>      
    </Layout>
  );
};

export default ProduitsParCategorie;