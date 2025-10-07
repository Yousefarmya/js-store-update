'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { fetchProducts } from '@/lib/features/productsSlice';
import { fetchCategories } from '@/lib/features/categoriesSlice';
import { fetchCart } from '@/lib/features/cartSlice';
import { fetchWishlist } from '@/lib/features/wishlistSlice';
import ProductCard from '@/components/ProductCard';
import CategoriesSlider from '@/components/CategoriesSlider';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const dispatch = useAppDispatch();
  const { products, isLoading } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts(1));
    dispatch(fetchCategories());
    
    // Check if user is logged in
    const token = localStorage.getItem('userToken');
    if (token) {
      dispatch(fetchCart());
      dispatch(fetchWishlist());
    }
  }, [dispatch]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="mb-12">
        <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg p-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to FreshCart
          </h1>
          <p className="text-xl mb-6">
            Discover amazing products at great prices
          </p>
        </div>
      </section>

      {/* Categories Slider */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>
        <CategoriesSlider />
      </section>

      {/* Products Section */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
