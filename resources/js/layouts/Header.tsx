import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const { auth, categories } = usePage().props;

  return (
    <header className="border-b border-[#B8B8B8]">
      <div className="container mx-auto px-2 py-2 pb-1">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link href={'/'} className="w-12 h-12 flex items-center justify-center">
              <img src="/logo.jpg" alt="Logo" />
            </Link>
          </div>

          {/* Menu Desktop (masqué sur mobile) */}
          <nav className="hidden md:flex space-x-8">
            <Link href='/products/featured' className="nav-link text-lg font-medium hover:text-pixel-teal">Meilleur vente</Link>
            <Link href='/nouveautes' className="nav-link text-lg font-medium hover:text-pixel-teal">Dernière nouveauté</Link>
            <Link href='/products/flash-sale' className="nav-link text-lg font-medium hover:text-pixel-teal">Vente flash</Link>
            <Link href='/become-seller' className="nav-link text-lg font-medium hover:text-pixel-teal">Vendre chez VVS Store</Link>
          </nav>

          {/* Boutons de connexion/inscription ou profil (selon l'état d'authentification) */}
          {auth.user ? (
            <div className="hidden md:flex relative">
              <button
                title="user"
                className="flex items-center text-sm rounded-full focus:outline-none"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              >
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-[#4B3FCF] to-[#9e6FeF] flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-100">
                    {auth.user.initials}
                  </span>
                </div>
              </button>
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-pixel-teal rounded-lg shadow-lg py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                    <div>
                      <p className="font-medium ">
                        {auth.user.name}
                      </p>
                      <p className="text-xs">
                        {auth.user.email}
                      </p>
                    </div>
                  </div>
                  {auth.user.role === 'admin' ? (
                    <Link
                      href="adminDashboard"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                    >
                      Dashboard (admin)
                    </Link>
                  ) : (
                    <Link
                      href="/settings/profile"
                      className="block px-4 py-2 hover:text-pixel-teal hover:bg-white text-white"
                    >
                      Mon compte
                    </Link>
                  )}
                  {/* <a href="#"className="block px-4 py-2 hover:text-pixel-teal hover:bg-white text-white">
                    Mes commandes
                  </a> */}
                  {/* <a href="#" className="block px-4 py-2 hover:text-pixel-teal hover:bg-white text-white">
                    Mes favoris
                  </a> */}
                  <Link
                    href="/logout"
                    method="post"
                    className="block mx-auto my-2 px-4 py-2 text-white bg-red-700 rounded-3xl border-2 border-gray-600"
                  >
                    Déconnexion
                  </Link>
                  <button type="button"
                  className='mx-auto my-2 block bg-white text-pixel-teal h-6 w-6 rounded-full'                 
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}>
                    <X/>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden md:flex flex-wrap items-center justify-center">
              <Link href='/login' className="m-2 px-5 py-2 rounded-lg font-medium text-black border-2 border-pixel-teal hover:bg-pixel-teal hover:bg-opacity-10 transition">
                Se connecter
              </Link>
              <Link href='/register' className="wallet-btn m-2 px-5 py-2 rounded-lg font-medium text-white flex items-center">
                S'inscrire
              </Link>
            </div>
          )}

          {/* Bouton pour ouvrir le menu mobile (visible uniquement sur mobile) */}
          <div className="md:hidden flex items-center">
            <button
              className="text-pixel-teal"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile (plein écran, visible uniquement si mobileMenuOpen est true) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 shadow-lg absolute w-full z-50">
          <div className="container mx-auto px-4 py-2">
            <nav className="flex flex-col space-y-4">
              <Link href={'/products/featured'} className="nav-link text-lg font-medium hover:text-pixel-teal py-2">Meilleur vente</Link>
              <Link href={'/nouveautes'} className="nav-link text-lg font-medium hover:text-pixel-teal py-2">Dernière nouveauté</Link>
              <Link href={'/products/flash-sale'} className="nav-link text-lg font-medium hover:text-pixel-teal py-2">Vente flash</Link>
              <Link href={'/become-seller'} className="nav-link text-lg font-medium hover:text-pixel-teal py-2">Vendre chez VVS Store</Link>
              {!auth.user ? (
                <>
                  <Link href={'login'} className="px-5 py-2 rounded-lg font-medium text-black border-2 border-pixel-teal hover:bg-pixel-teal hover:bg-opacity-10 transition text-center">
                    Se connecter
                  </Link>
                  <Link href={'register'} className="wallet-btn px-5 py-2 rounded-lg font-medium text-white flex items-center justify-center">
                    S'inscrire
                  </Link>
                </>
              ) : null}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
