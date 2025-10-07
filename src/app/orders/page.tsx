'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/lib/hooks';
import { orderService } from '@/services/orderService';
import { Loader2, Package } from 'lucide-react';
import Image from 'next/image';

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    const loadOrders = async () => {
      try {
        const response = await orderService.getUserOrders();
        setOrders(response || []);
      } catch (error) {
        console.error('Failed to load orders', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, [isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Package className="w-24 h-24 mx-auto text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-700 mb-4">No orders yet</h2>
        <p className="text-gray-600 mb-6">Start shopping to see your orders here</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order._id || order.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">Order #{order._id?.slice(-8) || order.id}</h3>
                <p className="text-sm text-gray-600">
                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">{order.totalOrderPrice} EGP</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm ${
                  order.isDelivered 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {order.isDelivered ? 'Delivered' : 'Processing'}
                </span>
              </div>
            </div>

            {order.cartItems && order.cartItems.length > 0 && (
              <div className="border-t pt-4 space-y-3">
                {order.cartItems.map((item: any, index: number) => (
                  <div key={index} className="flex gap-4">
                    <div className="relative w-16 h-16 flex-shrink-0">
                      <Image
                        src={item.product?.imageCover || '/placeholder.png'}
                        alt={item.product?.title || 'Product'}
                        fill
                        className="object-cover rounded-md"
                      />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-medium">{item.product?.title}</h4>
                      <p className="text-sm text-gray-600">Quantity: {item.count}</p>
                      <p className="text-sm font-semibold text-primary">{item.price} EGP</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {order.shippingAddress && (
              <div className="border-t mt-4 pt-4">
                <h4 className="font-semibold mb-2">Shipping Address</h4>
                <p className="text-sm text-gray-600">{order.shippingAddress.details}</p>
                <p className="text-sm text-gray-600">{order.shippingAddress.city}</p>
                <p className="text-sm text-gray-600">{order.shippingAddress.phone}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
