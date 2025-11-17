import { Link, usePage } from '@inertiajs/react';

const Category = () => {
    
    const { categories } = usePage().props;
    
  return (
    <section className="py-16">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Nos Catégories</h2>
                <div className="pixel-divider w-32 mx-auto my-6"></div>
                <p className="max-w-2xl mx-auto">
                    Parcourez nos catégories phares et trouvez ce qui vous correspond.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                {/* Affichage de la liste des categories */}
                {
                    categories.map((categorie) => {
                        return(
                            <div key={categorie.id} className="category-card rounded-xl overflow-hidden">
                                <div className="pixel-image-frame h-48">
                                    <img alt={categorie.nom} className="w-full h-full object-cover" src={categorie.image}/>
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-heading font-bold mb-2">{categorie.nom}</h3>
                                    <p className=" mb-4">{categorie.description}</p>
                                    <Link href={`/categorie/${categorie.nom}`} target="_blank" className="px-6 py-2 rounded-lg font-medium text-[#4B3FCF] border-2 border-[#4B3FCF] hover:bg-pixel-teal hover:bg-opacity-10 transition">
                                        Découvrir
                                    </Link>
                                </div>
                            </div>
                        )
                    }
                    )
                }
            </div>
        </div>
    </section>
  );
};

export default Category;
