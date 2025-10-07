'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';

export default function AuthDebug() {
  const { data: session, status } = useSession();
  const [token, setToken] = useState<string | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    setToken(localStorage.getItem('userToken'));
  }, [session]);

  if (!show) {
    return (
      <button
        onClick={() => setShow(true)}
        className="fixed bottom-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-600 z-50"
      >
        🔍 Debug Auth
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white border-2 border-blue-500 rounded-lg shadow-2xl p-4 max-w-md z-50">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-lg">🔍 Auth Debug</h3>
        <button
          onClick={() => setShow(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Status:</span>
          <span className={`px-2 py-1 rounded ${
            status === 'authenticated' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {status}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold">Session:</span>
          <span className={`px-2 py-1 rounded ${
            session ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {session ? '✅ Exists' : '❌ Null'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold">Token:</span>
          <span className={`px-2 py-1 rounded ${
            token ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {token ? '✅ Exists' : '❌ Null'}
          </span>
        </div>

        {session?.user?.email && (
          <div className="pt-2 border-t">
            <span className="font-semibold">Email:</span> {session.user.email}
          </div>
        )}

        {token && (
          <div className="pt-2 border-t">
            <span className="font-semibold">Token (first 20 chars):</span>
            <div className="text-xs bg-gray-100 p-1 rounded mt-1 break-all">
              {token.substring(0, 40)}...
            </div>
          </div>
        )}

        <div className="pt-3 border-t">
          <div className={`p-2 rounded text-center font-bold ${
            session && token ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {session && token ? '✅ Should Work!' : '❌ Won\'t Work!'}
          </div>
        </div>

        {(!session || !token) && (
          <div className="pt-2 text-xs text-gray-600">
            <p>⚠️ Cart & Wishlist won't work</p>
            <p>→ Logout and login again</p>
          </div>
        )}
      </div>
    </div>
  );
}
