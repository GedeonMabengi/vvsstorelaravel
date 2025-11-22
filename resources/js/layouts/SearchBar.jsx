import { Link,usePage } from "@inertiajs/react";

const Header = () => {

  const { auth } = usePage().props;

  return (
    <div className="border-b border-[#B8B8B8] py-1">
        <div className="container mx-auto px-4">
            <div className="flex items-center max-w-4xl mx-auto">
                <div className="relative flex flex-1 items-center justify-center">
                    <input type="text" placeholder="Rechercher un produit..." className="w-full px-1 py-1 rounded-lg bg-opacity-60 border border-pixel-teal focus:outline-none focus:ring-2 focus:ring-pixel-pink focus:border-transparent" />
                    <i className="h-5 w-5 absolute right-4 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-pixel-teal"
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
                    </i>
                </div>
                <div className="flex relative items-center space-x-4 ml-6">
                    <Link href='/cart' className="p-1 hover:shadow-pixel-light-blue hover:shadow rounded-lg bg-opacity-60 border border-pixel-teal hover:bg-opacity-80 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-pixel-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <div className="absolute flex items-center justify-center -top-3 left-4 text-white font-bold bg-pixel-teal h-6 w-6 rounded-full">
                          {auth.user ? (
                            <>{auth.user.cartTotalsItems}</>
                            ):<>0</>
                          }
                        </div>
                    </Link>
                    <button className="p-1 rounded-lg bg-opacity-60 border border-pixel-teal hover:bg-opacity-80 transition">
                        <span className="text-pixel-teal font-medium">FR/EN</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Header;