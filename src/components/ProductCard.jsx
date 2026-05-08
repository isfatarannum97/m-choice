import { motion } from 'framer-motion';
import { Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const { dispatch } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const addToCart = () => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 relative"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden aspect-[3/4]">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.images[imageIndex] || product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 product-hover"
          />
        </Link>
        
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-xs font-medium">
            NEW
          </span>
        )}
        
        {product.isSale && (
          <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            -{product.discount}%
          </span>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2"
        >
          <button
            onClick={addToCart}
            className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white shadow-lg"
          >
            <ShoppingCart className="w-5 h-5 text-gray-900" />
          </button>
          <button className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white shadow-lg">
            <Heart className="w-5 h-5 text-gray-900" />
          </button>
        </motion.div>
      </div>

      <div className="p-6">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-medium text-lg group-hover:text-black dark:group-hover:text-white transition-colors mb-2 line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            {product.isSale ? (
              <>
                <span className="text-2xl font-bold text-gray-900 dark:text-white">${product.price}</span>
                <span className="text-sm text-gray-500 line-through ml-2">${product.originalPrice}</span>
              </>
            ) : (
              <span className="text-2xl font-bold text-gray-900 dark:text-white">${product.price}</span>
            )}
          </div>
          <div className="flex items-center space-x-1 text-sm text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(product.rating) ? '★' : '☆'} />
            ))}
            <span>({product.reviews})</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;