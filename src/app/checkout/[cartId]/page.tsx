'use client';

import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAppSelector } from '@/lib/hooks';
import { orderService } from '@/services/orderService';
import { useRouter, useParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { Loader2, CreditCard, Banknote } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const params = useParams();
  const cartId = params.cartId as string;
  const { totalCartPrice } = useAppSelector((state) => state.cart);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'online'>('cash');

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('userToken') : null;
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const formik = useFormik({
    initialValues: {
      details: '',
      phone: '',
      city: '',
    },
    validationSchema: Yup.object({
      details: Yup.string().required('Address details are required'),
      phone: Yup.string()
        .matches(/^01[0125][0-9]{8}$/, 'Invalid Egyptian phone number')
        .required('Phone is required'),
      city: Yup.string().required('City is required'),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        if (paymentMethod === 'cash') {
          await orderService.createCashOrder(cartId, values);
          toast.success('Order placed successfully!');
          router.push('/orders');
        } else {
          const response = await orderService.checkoutSession(cartId, values);
          if (response.session?.url) {
            window.location.href = response.session.url;
          }
        }
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to place order');
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Shipping Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>

            <form onSubmit={formik.handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="details" className="block text-sm font-medium text-gray-700 mb-1">
                  Address Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
                  placeholder="Street, building number, floor..."
                  {...formik.getFieldProps('details')}
                />
                {formik.touched.details && formik.errors.details && (
                  <p className="mt-1 text-sm text-red-600">{formik.errors.details}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
                  placeholder="01xxxxxxxxx"
                  {...formik.getFieldProps('phone')}
                />
                {formik.touched.phone && formik.errors.phone && (
                  <p className="mt-1 text-sm text-red-600">{formik.errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
                  placeholder="Cairo"
                  {...formik.getFieldProps('city')}
                />
                {formik.touched.city && formik.errors.city && (
                  <p className="mt-1 text-sm text-red-600">{formik.errors.city}</p>
                )}
              </div>

              {/* Payment Method Selection */}
              <div className="pt-4">
                <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition ${
                      paymentMethod === 'cash'
                        ? 'border-primary bg-green-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <Banknote className="w-8 h-8" />
                    <span className="font-medium">Cash on Delivery</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('online')}
                    className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition ${
                      paymentMethod === 'online'
                        ? 'border-primary bg-green-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <CreditCard className="w-8 h-8" />
                    <span className="font-medium">Online Payment</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary text-black py-3 rounded-md hover:bg-green-600 transition font-semibold disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    {paymentMethod === 'cash' ? 'Place Order' : 'Pay Now'}
                  </>
                )}
              </button>
            </form>
          </div>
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

            <div className="bg-gray-50 p-4 rounded-md">
              <p className="text-sm text-gray-600">
                Payment Method: <span className="font-semibold text-gray-900">
                  {paymentMethod === 'cash' ? 'Cash on Delivery' : 'Online Payment'}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
