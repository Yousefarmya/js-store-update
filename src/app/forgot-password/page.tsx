'use client';

import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { authService } from '@/services/authService';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<'email' | 'code' | 'reset'>('email');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Step 1: Email form
  const emailFormik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email').required('Email is required'),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        await authService.forgotPassword(values);
        setEmail(values.email);
        setStep('code');
        toast.success('Reset code sent to your email');
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to send reset code');
      } finally {
        setIsLoading(false);
      }
    },
  });

  // Step 2: Verify code
  const codeFormik = useFormik({
    initialValues: {
      resetCode: '',
    },
    validationSchema: Yup.object({
      resetCode: Yup.string().required('Reset code is required'),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        await authService.verifyResetCode(values);
        setStep('reset');
        toast.success('Code verified successfully');
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Invalid reset code');
      } finally {
        setIsLoading(false);
      }
    },
  });

  // Step 3: Reset password
  const resetFormik = useFormik({
    initialValues: {
      newPassword: '',
    },
    validationSchema: Yup.object({
      newPassword: Yup.string()
        .matches(/^[A-Z][a-z0-9]{5,10}$/, 'Password must start with uppercase letter and be 6-11 characters')
        .required('Password is required'),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        await authService.resetPassword({ email, newPassword: values.newPassword });
        toast.success('Password reset successful! Please login');
        router.push('/login');
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to reset password');
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Reset your password
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {step === 'email' && 'Enter your email to receive a reset code'}
            {step === 'code' && 'Enter the code sent to your email'}
            {step === 'reset' && 'Enter your new password'}
          </p>
        </div>

        {/* Step 1: Email */}
        {step === 'email' && (
          <form className="mt-8 space-y-6" onSubmit={emailFormik.handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="Email address"
                {...emailFormik.getFieldProps('email')}
              />
              {emailFormik.touched.email && emailFormik.errors.email && (
                <p className="mt-1 text-sm text-red-600">{emailFormik.errors.email}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Reset Code'}
            </button>
          </form>
        )}

        {/* Step 2: Verify Code */}
        {step === 'code' && (
          <form className="mt-8 space-y-6" onSubmit={codeFormik.handleSubmit}>
            <div>
              <label htmlFor="resetCode" className="block text-sm font-medium text-gray-700 mb-1">
                Reset Code
              </label>
              <input
                id="resetCode"
                name="resetCode"
                type="text"
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="Enter reset code"
                {...codeFormik.getFieldProps('resetCode')}
              />
              {codeFormik.touched.resetCode && codeFormik.errors.resetCode && (
                <p className="mt-1 text-sm text-red-600">{codeFormik.errors.resetCode}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify Code'}
            </button>
          </form>
        )}

        {/* Step 3: Reset Password */}
        {step === 'reset' && (
          <form className="mt-8 space-y-6" onSubmit={resetFormik.handleSubmit}>
            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                id="newPassword"
                name="newPassword"
                type="password"
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="New password"
                {...resetFormik.getFieldProps('newPassword')}
              />
              {resetFormik.touched.newPassword && resetFormik.errors.newPassword && (
                <p className="mt-1 text-sm text-red-600">{resetFormik.errors.newPassword}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Reset Password'}
            </button>
          </form>
        )}

        <div className="text-center">
          <Link href="/login" className="font-medium text-primary hover:text-green-600">
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
