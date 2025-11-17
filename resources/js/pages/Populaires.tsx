import Layout from '@/Components/Layout/Layout';
import HeroSection from '../components/Sections/HeroSection';
import FeaturedProducts from '@/components/Sections/FeaturedProduct'
import Category from '@/components/Sections/Category'

const Home = ({ featuredProducts, auth, categories }) => {
  console.log('Home',auth);
  return (
    <Layout title="Accueil" auth={auth} categories={categories}>
      <HeroSection featuredProducts={featuredProducts}/>
      <Category categories={categories}/>
      <FeaturedProducts products={featuredProducts} />
    </Layout>
  );
};

export default Home;