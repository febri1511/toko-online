"use client";
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const res = await signIn('credentials', {
      email: email.trim().toLowerCase(),
      password,
      redirect: false,
    });
    if (res?.error) {
      setError(res.error);
    } else {
      router.push('/');
      router.refresh();
    }
  }

  return (
    <div className="max-w-md mx-auto mt-28 p-8 border rounded bg-white shadow">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label>
          Email
          <input
            name="email"
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border mt-1 p-2 rounded"
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border mt-1 p-2 rounded"
          />
        </label>
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button type="submit" className="bg-black text-white rounded py-2 font-bold mt-2">Login</button>
      </form>
      <div className="mt-2">
        Belum punya akun? <a href="/register" className="text-blue-600">Register</a>
      </div>
    </div>
  );
}
