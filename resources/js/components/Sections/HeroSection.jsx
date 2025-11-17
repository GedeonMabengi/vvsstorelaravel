import { Link } from '@inertiajs/react';

const HeroSection = () => {

  return (
    <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pixel-purple rounded-full mix-blend-soft-light filter blur-3xl opacity-30"></div>
            <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-pixel-teal rounded-full mix-blend-soft-light filter blur-3xl opacity-30"></div>
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
            <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 mb-12 md:mb-0">
                     <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight">
                        Découvrez nos <br/>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4B3FCF] to-[#9e6FeF]">Meilleures Offres</span>
                    </h1>
                    <p className="text-lg text-[#1C1C1C] mb-8 max-w-lg">
                        Explorez notre collection exclusive de produits sélectionnés pour vous.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link href="/nouveautes" className="wallet-btn px-8 py-3 rounded-lg font-medium text-white text-lg">
                            Explorer la collection
                        </Link>
                        <Link href="/become-seller" className="px-8 py-3 rounded-lg font-medium text-[#1C1C1C] text-lg border-2 border-pixel-teal hover:bg-pixel-teal hover:bg-opacity-10 transition">
                            Devenir partenaire
                        </Link>
                    </div>
                </div>

                <div className="md:w-1/2 flex justify-center">
                    <div className="w-full max-w-md">
                        <img src="./illustration.png"
                             alt="VVS Store Collection" className="w-full rounded-3xl border-2 border-pixel-light-blue h-auto object-cover"/>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default HeroSection;