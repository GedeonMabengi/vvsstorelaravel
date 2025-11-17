import { Head, Link, useForm } from '@inertiajs/react';
import Layout from '@/Components/Layout/Layout';
import Button from '@/components/ui/Button';
import InputError from '@/components/input-error';

const Register = ({ auth }) => {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData(name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('register'), {
      onFinish: () => reset('password', 'password_confirmation'),
    });
  };

  return (
    <Layout title="Inscription" auth={auth}>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-[#1C1C1C]">
            Rejoignez <br />
            <span translate='no' className="bg-clip-text text-transparent bg-gradient-to-r from-pixel-teal to-pixel-pink">
              VVS_STORE
            </span>
          </h1>
        </div>
      </section>

      {/* Formulaire d'inscription */}
      <section className="py-6 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="border-2 border-pixel-light-blue rounded-xl p-8 bg-pixel-grayx bg-opacity-40">
              <h2 className="text-2xl font-bold mb-6 text-center text-[#1C1C1C]">S'inscrire</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nom complet */}
                <div>
                  <label htmlFor="name" className="block text-lg font-medium mb-2 text-[#1C1C1C]">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    className="form-input w-full px-5 py-3 rounded-lg focus:outline-none border border-gray-300 bg-white text-black"
                    placeholder="Votre nom complet"
                    required
                  />
                  <InputError message={errors.name} className="mt-2" />
                </div>
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-lg font-medium mb-2 text-[#1C1C1C]">
                    Adresse email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={data.email}
                    onChange={handleChange}
                    className="form-input w-full px-5 py-3 rounded-lg focus:outline-none border border-gray-300 bg-white text-black"
                    placeholder="Votre adresse email"
                    required
                  />
                  <InputError message={errors.email} className="mt-2" />
                </div>
                {/* Mot de passe */}
                <div>
                  <label htmlFor="password" className="block text-lg font-medium mb-2 text-[#1C1C1C]">
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={data.password}
                    onChange={handleChange}
                    className="form-input w-full px-5 py-3 rounded-lg focus:outline-none border border-gray-300 bg-white text-black"
                    placeholder="Votre mot de passe"
                    required
                  />
                  <InputError message={errors.password} className="mt-2" />
                </div>
                {/* Confirmation mot de passe */}
                <div>
                  <label htmlFor="password_confirmation" className="block text-lg font-medium mb-2 text-[#1C1C1C]">
                    Confirmer le mot de passe
                  </label>
                  <input
                    type="password"
                    id="password_confirmation"
                    name="password_confirmation"
                    value={data.password_confirmation}
                    onChange={handleChange}
                    className="form-input w-full px-5 py-3 rounded-lg focus:outline-none border border-gray-300 bg-white text-black"
                    placeholder="Confirmez votre mot de passe"
                    required
                  />
                </div>
                {/* Conditions d'utilisation */}
                <div className="flex items-center mb-4">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    className="h-4 w-4 text-pixel-teal focus:ring-pixel-pink border-gray-300 rounded"
                  />
                  <label htmlFor="terms" className="ml-2 block text-sm text-gray-600">
                    J'accepte les{' '}
                    <a href="#" className="text-pixel-teal hover:text-pixel-pink">
                      conditions d'utilisation
                    </a>{' '}
                    et la{' '}
                    <a href="#" className="text-pixel-teal hover:text-pixel-pink">
                      politique de confidentialité
                    </a>
                    .
                  </label>
                </div>
                {/* Bouton d’envoi */}
                <div>
                  <Button
                    type="submit"
                    variant="primary"
                    className="wallet-btn px-6 py-3 rounded-lg font-medium text-[#1C1C1C] w-full text-center flex items-center justify-center"
                    disabled={processing}
                  >
                    {processing && <span className="animate-spin mr-1">...</span>}
                    S'inscrire
                  </Button>
                </div>
              </form>
              <div className="pixel-divider my-6 border-t border-pixel-light-blue opacity-50" />
              <div className="text-center">
                <p className="text-gray-600 mb-4">Vous avez déjà un compte ?</p>
                <Link
                  href="/login"
                  className="m-2 px-5 py-2 rounded-lg font-medium text-[#1C1C1C] border-2 border-pixel-teal hover:bg-pixel-teal hover:bg-opacity-10 transition inline-block"
                >
                  Se connecter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Register;