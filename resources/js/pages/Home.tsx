import Layout from '@/layouts/Layout';
import HeroSection from '@/components/Sections/HeroSection';
import FeaturedProducts from '@/components/Sections/FeaturedProduct'
import Category from '@/components/Sections/Category'

const Home = ({ featuredProducts, auth}) => {

  return (
    <Layout title="Accueil" auth={auth} >
      <HeroSection featuredProducts={featuredProducts}/>
      <Category/>
      <FeaturedProducts products={featuredProducts} />
    </Layout>
  );
};

export default Home;