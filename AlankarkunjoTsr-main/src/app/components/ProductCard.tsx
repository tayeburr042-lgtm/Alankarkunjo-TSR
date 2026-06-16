import { Link } from 'react-router';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Product } from '../data/products';
import { useStore } from '../data/store';
import { useState } from 'react';

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [added, setAdded] = useState(false);
  const inWish = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, product.colors[0], product.sizes[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-[#B76E79]/10">
        {/* Image */}
        <div className="relative overflow-hidden bg-[#FFF0F5] aspect-square">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="bg-[#B76E79] text-white text-xs px-2.5 py-1 rounded-full font-medium">নতুন</span>
            )}
            {product.isBestSeller && (
              <span className="bg-[#D4956A] text-white text-xs px-2.5 py-1 rounded-full font-medium">বেস্ট সেলার</span>
            )}
            {product.isLimited && (
              <span className="bg-[#3D1F0F] text-white text-xs px-2.5 py-1 rounded-full font-medium">সীমিত</span>
            )}
            {product.discount > 0 && (
              <span className="bg-red-500 text-white text-xs px-2.5 py-1 rounded-full font-medium">-{product.discount}%</span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleWishlist}
              className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors ${
                inWish ? 'bg-[#B76E79] text-white' : 'bg-white text-[#3D1F0F] hover:bg-[#B76E79] hover:text-white'
              }`}
            >
              <Heart size={16} fill={inWish ? 'currentColor' : 'none'} />
            </button>
            <Link
              to={`/product/${product.id}`}
              onClick={e => e.stopPropagation()}
              className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#B76E79] hover:text-white text-[#3D1F0F] transition-colors"
            >
              <Eye size={16} />
            </Link>
          </div>

          {/* Out of stock overlay */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white text-[#3D1F0F] px-4 py-2 rounded-full text-sm font-medium">স্টক নেই</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-[#9C6E63] text-xs mb-1 capitalize">
            {product.category.replace(/-/g, ' ')}
          </p>
          <h3 className="text-[#3D1F0F] font-medium mb-2 line-clamp-2 leading-snug" style={{ fontSize: '0.9rem' }}>
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex">
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={12}
                  className={s <= Math.round(product.rating) ? 'text-[#D4956A]' : 'text-gray-200'}
                  fill={s <= Math.round(product.rating) ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            <span className="text-[#9C6E63] text-xs">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[#B76E79] font-bold" style={{ fontSize: '1.05rem' }}>৳{product.price.toLocaleString('bn-BD')}</span>
              {product.originalPrice > product.price && (
                <span className="text-[#9C6E63] line-through text-sm">৳{product.originalPrice.toLocaleString('bn-BD')}</span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-full transition-all ${
                added
                  ? 'bg-green-500 text-white'
                  : product.stock === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-[#B76E79] text-white hover:bg-[#a05d6a]'
              }`}
            >
              <ShoppingCart size={13} />
              <span>{added ? 'যোগ হয়েছে!' : 'কার্টে যোগ'}</span>
            </button>
          </div>

          {/* Stock warning */}
          {product.stock > 0 && product.stock <= 5 && (
            <p className="text-red-500 text-xs mt-2">মাত্র {product.stock}টি বাকি!</p>
          )}
        </div>
      </div>
    </Link>
  );
}
