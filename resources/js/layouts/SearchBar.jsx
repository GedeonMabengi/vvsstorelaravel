const Header = () => {

  return (
    <div className="border-b border-[#B8B8B8] py-4">
        <div className="container mx-auto px-4">
            <div className="flex items-center max-w-4xl mx-auto">
                <div className="relative flex-1">
                    <input type="text" placeholder="Rechercher un produit..." className="w-full px-5 py-3 rounded-lg bg-opacity-60 border border-pixel-teal focus:outline-none focus:ring-2 focus:ring-pixel-pink focus:border-transparent" />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-pixel-teal absolute right-4 top-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>

                </div>
                <div className="flex items-center space-x-4 ml-6">
                    <button className="p-3 rounded-lg bg-opacity-60 border border-pixel-teal hover:bg-opacity-80 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pixel-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </button>
                    <button className="p-3 rounded-lg bg-opacity-60 border border-pixel-teal hover:bg-opacity-80 transition">
                        <span className="text-pixel-teal font-medium">FR/EN</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Header;