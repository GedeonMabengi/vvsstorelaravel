import React from 'react';

const Footer = () => {
  return (
    <>
    <footer className="pixel-bg border-t border-pixel-gray pt-16 pb-8">
        <div className="container mx-auto px-4">
            <div className="flex items-center space-x-2 mb-6">
                    <div className="w-10 h-10 flex items-center justify-center">
                        <img src="/logo.jpg" alt="Logo" className="h-8" />
                    </div>
                <h3 className="text-xl font-heading font-bold" translate='no' >VVS Store</h3>
            </div>
            <p className="text-gray-600 mb-6">
                &copy; {new Date().getFullYear()} Plateforme premium pour l'achat et la vente de produits en ligne.
            </p>
        </div>
    </footer>
    </>
  );
};

export default Footer;