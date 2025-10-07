'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { fetchWishlist } from '@/lib/features/wishlistSlice';
import { wishlistService } from '@/services/wishlistService';
import ProductCard from '@/components/ProductCard';
import { Loader2, Heart } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function WishlistPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { items, isLoading } = useAppSelector((state) => state.wishlist);
  const [wishlistProducts, setWishlistProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
    if (!token) {
      router.push('/login');
      return;
    }
    
    const loadWishlist = async () => {
      setLoading(true);
      try {
        await dispatch(fetchWishlist()).unwrap();
        const response = await wishlistService.getWishlist();
        setWishlistProducts(response.data || []);
      } catch (error) {
        console.error('Failed to load wishlist', error);
      } finally {
        setLoading(false);
      }
    };

    loadWishlist();
  }, [dispatch, router]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!wishlistProducts || wishlistProducts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Heart className="w-24 h-24 mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Your wishlist is empty</h2>
        <Link
          href="/products"
          className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-green-600 transition"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Wishlist</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlistProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
