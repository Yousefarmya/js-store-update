'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { fetchProductById } from '@/lib/features/productsSlice';
import { addToCart } from '@/lib/features/cartSlice';
import { addToWishlist, removeFromWishlist } from '@/lib/features/wishlistSlice';
import Image from 'next/image';
import { Loader2, Heart, ShoppingCart, Star } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const productId = params.id as string;
  
  const { currentProduct, isLoading } = useAppSelector((state) => state.products);
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { items: wishlistItems } = useAppSelector((state) => state.wishlist);
  
  const [selectedImage, setSelectedImage] = useState<string>('');
  const isInWishlist = currentProduct ? wishlistItems.includes(currentProduct._id) : false;

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById(productId));
    }
  }, [dispatch, productId]);

  useEffect(() => {
    if (currentProduct) {
      setSelectedImage(currentProduct.imageCover);
    }
  }, [currentProduct]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Please login first');
      router.push('/login');
      return;
    }
    
    try {
      await dispatch(addToCart(productId)).unwrap();
      toast.success('Product added to cart');
    } catch (error: any) {
      toast.error(error || 'Failed to add to cart');
    }
  };

  const handleToggleWishlist = async () => {
    if (!isAuthenticated) {
      toast.error('Please login first');
      router.push('/login');
      return;
    }

    try {
      if (isInWishlist) {
        await dispatch(removeFromWishlist(productId)).unwrap();
        toast.success('Removed from wishlist');
      } else {
        await dispatch(addToWishlist(productId)).unwrap();
        toast.success('Added to wishlist');
      }
    } catch (error: any) {
      toast.error(error || 'Failed to update wishlist');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!currentProduct) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-700">Product not found</h2>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div>
          <div className="relative h-96 mb-4 rounded-lg overflow-hidden bg-gray-100">
            <Image
              src={selectedImage}
              alt={currentProduct.title}
              fill
              className="object-contain"
            />
          </div>
          
          {/* Image Thumbnails */}
          {currentProduct.images && currentProduct.images.length > 0 && (
            <div className="grid grid-cols-5 gap-2">
              <div
                onClick={() => setSelectedImage(currentProduct.imageCover)}
                className={`relative h-20 cursor-pointer rounded-md overflow-hidden border-2 ${
                  selectedImage === currentProduct.imageCover ? 'border-primary' : 'border-gray-200'
                }`}
              >
                <Image
                  src={currentProduct.imageCover}
                  alt={currentProduct.title}
                  fill
                  className="object-cover"
                />
              </div>
              {currentProduct.images.map((image: string, index: number) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`relative h-20 cursor-pointer rounded-md overflow-hidden border-2 ${
                    selectedImage === image ? 'border-primary' : 'border-gray-200'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${currentProduct.title} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{currentProduct.title}</h1>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{currentProduct.ratingsAverage}</span>
              <span className="text-gray-500">({currentProduct.ratingsQuantity} reviews)</span>
            </div>
          </div>

          <div className="mb-4">
            <span className="text-sm text-gray-600">Category: </span>
            <span className="text-primary font-medium">{currentProduct.category?.name}</span>
          </div>

          {currentProduct.brand && (
            <div className="mb-4">
              <span className="text-sm text-gray-600">Brand: </span>
              <span className="font-medium">{currentProduct.brand.name}</span>
            </div>
          )}

          <div className="mb-6">
            {currentProduct.priceAfterDiscount ? (
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-primary">
                  {currentProduct.priceAfterDiscount} EGP
                </span>
                <span className="text-xl text-gray-500 line-through">
                  {currentProduct.price} EGP
                </span>
                <span className="bg-red-500 text-white px-2 py-1 rounded text-sm">
                  {Math.round(((currentProduct.price - currentProduct.priceAfterDiscount) / currentProduct.price) * 100)}% OFF
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-primary">
                {currentProduct.price} EGP
              </span>
            )}
          </div>

          <p className="text-gray-700 mb-6 leading-relaxed">
            {currentProduct.description}
          </p>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-black py-3 rounded-md hover:bg-green-600 transition flex items-center justify-center gap-2 font-semibold"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>

            <button
              onClick={handleToggleWishlist}
              className={`px-6 py-3 rounded-md border-2 transition ${
                isInWishlist
                  ? 'border-red-500 bg-red-50 text-red-500'
                  : 'border-gray-300 hover:border-primary'
              }`}
            >
              <Heart
                className={`w-6 h-6 ${
                  isInWishlist ? 'fill-red-500' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
