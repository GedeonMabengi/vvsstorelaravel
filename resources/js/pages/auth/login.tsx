import { Head, Link, useForm } from '@inertiajs/react';
import Layout from "@/layouts/Layout"
import Button from '@/Components/ui/Button';
import InputError from '@/components/input-error';
import { useFlash } from '@/Hooks/useFlash';

const Login = ({ auth, status, canResetPassword }) => {

  const { flash } = usePage().props as {
      flash: { success?: string; error?: string };
  };

  useFlash();
  const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData(name, type === 'checkbox' ? checked : value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('login'), {
      onFinish: () => {},
    });
  };

  return (
    <Layout title="Connexion" auth={auth}>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-[#1C1C1C]">
            Bienvenue sur <br />
            <span translate='no' className="bg-clip-text text-transparent bg-gradient-to-r from-pixel-teal to-pixel-pink">
              VVS-STORE
            </span>
          </h1>
        </div>
      </section>

      {/* Formulaire de connexion */}
      <section className="py-6 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="border-2 border-pixel-light-blue rounded-xl p-8 bg-pixel-grayx bg-opacity-40">
              <h2 className="text-2xl font-bold mb-6 text-center text-[#1C1C1C]">Se connecter</h2>
              {status && (
                <div className="mb-4 text-center text-sm font-medium text-green-600">
                  {status}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-6">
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
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="remember"
                      name="remember"
                      checked={data.remember}
                      onChange={handleChange}
                      className="h-4 w-4 text-pixel-teal focus:ring-pixel-pink border-gray-300 rounded"
                    />
                    <label htmlFor="remember" className="ml-2 block text-sm text-gray-600">
                      Se souvenir de moi
                    </label>
                  </div>
                  {canResetPassword && (
                    <Link
                      href={route('password.request')}
                      className="text-sm font-medium text-pixel-teal hover:text-pixel-pink"
                    >
                      Mot de passe oublié ?
                    </Link>
                  )}
                </div>
                <div>
                  <Button
                    type="submit"
                    variant="primary"
                    className="wallet-btn px-6 py-3 rounded-lg font-medium text-white w-full text-center flex items-center justify-center"
                    disabled={processing}
                  >
                    {processing ? (
                      <>
                        <span className="animate-spin mr-2" />
                        Connexion en cours...
                      </>
                    ) : (
                      "Se connecter"
                    )}
                  </Button>
                </div>
              </form>
              <div className="pixel-divider my-6 border-t border-pixel-light-blue opacity-50" />
              <div className="text-center">
                <p className="text-gray-600 mb-4">Vous n'avez pas de compte ?</p>
                <Link
                  href="/register"
                  className="wallet-btn px-6 py-2 rounded-lg font-medium text-white inline-block"
                >
                  S'inscrire
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Login;
