'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { addToCart } from '@/lib/features/cartSlice';
import { addToWishlist, removeFromWishlist } from '@/lib/features/wishlistSlice';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  priceAfterDiscount?: number;
  imageCover: string;
  category: any;
  brand: any;
  ratingsAverage: number;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { items: wishlistItems } = useAppSelector((state) => state.wishlist);
  
  const isInWishlist = wishlistItems.includes(product._id);

  const handleAddToCart = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
    
    // ONLY check token - ignore session
    const token = localStorage.getItem('userToken');
    console.log('Add to Cart - Token:', token ? 'EXISTS' : 'NULL');
    
    if (!token) {
      console.log('No token, redirecting to login');
      toast.error('Please login first');
      router.push('/login');
      return;
    }
    
    console.log('Token exists, adding to cart...');
    try {
      await dispatch(addToCart(product._id)).unwrap();
      toast.success('Product added to cart');
    } catch (error: any) {
      console.error('Add to cart error:', error);
      toast.error(error || 'Failed to add to cart');
    }
  };

  const handleToggleWishlist = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    e.nativeEvent.stopImmediatePropagation();
    
    // ONLY check token - ignore session
    const token = localStorage.getItem('userToken');
    console.log('Wishlist - Token:', token ? 'EXISTS' : 'NULL');
    
    if (!token) {
      console.log('No token, redirecting to login');
      toast.error('Please login first');
      router.push('/login');
      return;
    }
    
    console.log('Token exists, toggling wishlist...');

    try {
      if (isInWishlist) {
        await dispatch(removeFromWishlist(product._id)).unwrap();
        toast.success('Removed from wishlist');
      } else {
        await dispatch(addToWishlist(product._id)).unwrap();
        toast.success('Added to wishlist');
      }
    } catch (error: any) {
      toast.error(error || 'Failed to update wishlist');
    }
  };

  return (
    <div className="relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <Link href={`/products/${product._id}`}>
        <div className="relative h-64 overflow-hidden cursor-pointer">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      </Link>
      
      {/* Wishlist button - OUTSIDE Link */}
      <button
        type="button"
        onClick={handleToggleWishlist}
        className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition z-10"
        aria-label="Add to wishlist"
      >
        <Heart
          className={`w-5 h-5 ${
            isInWishlist ? 'fill-red-500 text-red-500' : 'text-gray-600'
          }`}
        />
      </button>
      
      <div className="p-4">
        <p className="text-sm text-primary font-medium mb-1">
          {product.category?.name}
        </p>
        <Link href={`/products/${product._id}`}>
          <h3 className="text-lg font-semibold mb-2 line-clamp-1 hover:text-primary cursor-pointer">
            {product.title}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {product.priceAfterDiscount ? (
              <>
                <span className="text-lg font-bold text-primary">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {product.price} EGP
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-primary">
                {product.price} EGP
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{product.ratingsAverage}</span>
          </div>
        </div>
        
        {/* Add to Cart button - OUTSIDE Link */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full bg-primary text-black py-2 rounded-md hover:bg-green-600 transition flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
