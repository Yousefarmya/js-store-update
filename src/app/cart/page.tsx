'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { fetchCart, updateCartItemQuantity, removeFromCart, clearCart } from '@/lib/features/cartSlice';
import Image from 'next/image';
import Link from 'next/link';
import { Loader2, Trash2, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { items, totalCartPrice, isLoading, cartId } = useAppSelector((state) => state.cart);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
    if (!token) {
      router.push('/login');
      return;
    }
    dispatch(fetchCart());
  }, [dispatch, router]);

  const handleUpdateQuantity = async (productId: string, count: number) => {
    if (count < 1) return;
    try {
      await dispatch(updateCartItemQuantity({ productId, count })).unwrap();
    } catch (error: any) {
      toast.error(error || 'Failed to update quantity');
    }
  };

  const handleRemoveItem = async (productId: string) => {
    try {
      await dispatch(removeFromCart(productId)).unwrap();
      toast.success('Item removed from cart');
    } catch (error: any) {
      toast.error(error || 'Failed to remove item');
    }
  };

  const handleClearCart = async () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      try {
        await dispatch(clearCart()).unwrap();
        toast.success('Cart cleared');
      } catch (error: any) {
        toast.error(error || 'Failed to clear cart');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Your cart is empty</h2>
        <Link
          href="/products"
          className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-green-600 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Shopping Cart</h1>
        <button
          onClick={handleClearCart}
          className="text-red-500 hover:text-red-700 transition flex items-center gap-2"
        >
          <Trash2 className="w-5 h-5" />
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-lg shadow-md p-4 flex gap-4"
            >
              <div className="relative w-24 h-24 flex-shrink-0">
                <Image
                  src={item.product.imageCover}
                  alt={item.product.title}
                  fill
                  className="object-cover rounded-md"
                />
              </div>

              <div className="flex-grow">
                <h3 className="font-semibold text-lg mb-1">{item.product.title}</h3>
                <p className="text-primary font-bold mb-2">{item.price} EGP</p>

                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-md">
                    <button
                      onClick={() => handleUpdateQuantity(item.product._id, item.count - 1)}
                      className="px-3 py-1 hover:bg-gray-100 transition"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 border-x">{item.count}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item.product._id, item.count + 1)}
                      className="px-3 py-1 hover:bg-gray-100 transition"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => handleRemoveItem(item.product._id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-lg">{item.price * item.count} EGP</p>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">{totalCartPrice} EGP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">Free</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">{totalCartPrice} EGP</span>
              </div>
            </div>

            <Link
              href={`/checkout/${cartId}`}
              className="block w-full bg-primary text-black text-center py-3 rounded-md hover:bg-green-600 transition font-semibold"
            >
              Proceed to Pay
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
