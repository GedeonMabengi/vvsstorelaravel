import Layout from '@/layouts/Layout';
import { Link } from '@inertiajs/react'; // Link supprimé car inutilisé
import { useFlash } from '@/Hooks/useFlash';


const BecomePartner = ({ auth }) => { 

  useFlash();
  
  return (
    <Layout title="Devenir Partenaire" auth={auth}> {/* Titre mis à jour pour le SEO */}

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16">
        <div className="container mx-auto px-4 text-center">
          
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 leading-tight">
            Rejoignez notre réseau de <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pixel-teal to-pixel-pink">partenaires premium</span>
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
            VVS Store vous offre l'opportunité de vendre vos produits sur une plateforme haut de gamme, avec des outils et une visibilité optimale.
          </p>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Pourquoi nous choisir ?</h2>
            <div className="pixel-divider w-32 mx-auto my-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez les avantages exclusifs de notre programme partenaire.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Avantage 1 */}
            <div className="benefit-card rounded-xl p-8 text-center">
              <div className="pixel-image-frame w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-pixel-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold mb-3">Visibilité maximale</h3>
              <p className="text-gray-600">
                Vos produits seront mis en avant sur notre plateforme et promus auprès de notre communauté engagée.
              </p>
            </div>
            {/* Avantage 2 */}
            <div className="benefit-card rounded-xl p-8 text-center">
              <div className="pixel-image-frame w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-pixel-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold mb-3">Outils de vente puissants</h3>
              <p className="text-gray-600">
                Bénéficiez d'un tableau de bord complet pour gérer vos ventes, stocks et performances en temps réel.
              </p>
            </div>
            {/* Avantage 3 */}
            <div className="benefit-card rounded-xl p-8 text-center">
              <div className="pixel-image-frame w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-pixel-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15l8-8m0 0l-8-8m8 8H4" />
                </svg>
              </div>
              <h3 className="text-xl font-heading font-bold mb-3">Support dédié</h3>
              <p className="text-gray-600">
                Notre équipe est à votre disposition pour vous accompagner à chaque étape de votre partenariat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire d'inscription */}
      <section className="py-16 bg-pixel-gray bg-opacity-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Devenez partenaire dès aujourd'hui</h2>
            <div className="pixel-divider w-32 mx-auto my-6"></div>
            <p className="text-gray-300 max-w-2xl mx-auto">
              {/* Remplissez le formulaire ci-dessous pour commencer votre aventure avec VVS Store. */}
              Appuyez sur le bouton ci-dessous pour commencer votre aventure en tant que vendeur chez VVS Store
            </p>
          </div>
          <div className="max-w-2xl mx-auto text-center">
            {/* <form className="space-y-6">
              <div>
                <label htmlFor="nom" className="block text-lg font-medium mb-2">Nom complet</label>
                <input type="text" id="nom" className="form-input w-full px-5 py-3 rounded-lg focus:outline-none" placeholder="Votre nom complet" />
              </div>
              <div>
                <label htmlFor="email" className="block text-lg font-medium mb-2">Adresse email</label>
                <input type="email" id="email" className="form-input w-full px-5 py-3 rounded-lg focus:outline-none" placeholder="Votre adresse email" />
              </div>
              <div>
                <label htmlFor="entreprise" className="block text-lg font-medium mb-2">Nom de l'entreprise</label>
                <input type="text" id="entreprise" className="form-input w-full px-5 py-3 rounded-lg focus:outline-none" placeholder="Nom de votre entreprise" />
              </div>
              <div>
                <label htmlFor="telephone" className="block text-lg font-medium mb-2">Téléphone</label>
                <input type="tel" id="telephone" className="form-input w-full px-5 py-3 rounded-lg focus:outline-none" placeholder="Votre numéro de téléphone" />
              </div>
              <div>
                <label htmlFor="produits" className="block text-lg font-medium mb-2">Types de produits</label>
                <select id="produits" className="form-input w-full px-5 py-3 rounded-lg focus:outline-none">
                  <option>Électronique</option>
                  <option>Mode</option>
                  <option>Maison & Décoration</option>
                  <option>Beauté</option>
                  <option>Autre</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-lg font-medium mb-2">Message</label>
                <textarea id="message" rows={4} className="form-input w-full px-5 py-3 rounded-lg focus:outline-none" placeholder="Dites-nous en plus sur vos produits et vos attentes"></textarea>
              </div>
              <div className="text-center">
                <button type="submit" className="wallet-btn px-10 py-3 rounded-lg font-medium text-white text-lg">
                  Soumettre ma demande
                </button>
              </div>
            </form> */}

            <Link href="\become-seller" method='post' className="wallet-btn inline-block px-10 py-3 rounded-lg font-medium text-white text-lg">
              Devenir vendeur
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Questions fréquentes</h2>
            <div className="pixel-divider w-32 mx-auto my-6"></div>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Retrouvez les réponses aux questions les plus posées par nos partenaires.
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="pixel-border rounded-lg p-6">
              <h3 className="text-xl font-heading font-bold mb-3">Quels sont les critères pour devenir partenaire ?</h3>
              <p className="text-gray-300">
                Nous recherchons des partenaires proposant des produits de qualité, innovants et alignés avec notre image premium. Une sélection est effectuée après réception de votre demande.
              </p>
            </div>
            <div className="pixel-border rounded-lg p-6">
              <h3 className="text-xl font-heading font-bold mb-3">Quels sont les frais de partenariat ?</h3>
              <p className="text-gray-300">
                Nous appliquons une commission sur chaque vente réalisée via notre plateforme. Les détails vous seront communiqués après validation de votre candidature.
              </p>
            </div>
            <div className="pixel-border rounded-lg p-6">
              <h3 className="text-xl font-heading font-bold mb-3">Comment sont gérés les stocks et les livraisons ?</h3>
              <p className="text-gray-300">
                Vous gérez vos stocks via votre tableau de bord. Les livraisons peuvent être assurées par vos soins ou via nos partenaires logistiques, selon votre préférence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BecomePartner;