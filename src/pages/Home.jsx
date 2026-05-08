import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/products';

const Home = () => {
  const featured = products.slice(0, 8);
  const newArrivals = products.filter(p => p.isNew).slice(0, 6);

  return (
    <>
      <Hero />
      
      {/* Featured Collections */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
              Featured Collections
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover our curated selection of premium fashion essentials
            </p>
          </motion.div>
          
          <ProductGrid products={featured} columns={4} />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-6">
              New Arrivals
            </h2>
          </motion.div>
          
          <ProductGrid products={newArrivals} columns={3} />
        </div>
      </section>
    </>
  );
};

export default Home;