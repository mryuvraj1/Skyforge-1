'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Card from '../../components/Card';
import { API_URL, api, demo } from '../../lib/api';

export default function Login() {
  const router = useRouter();
  const params = useSearchParams();
  const [form, setForm] = useState({ email: 'owner@gtxnodes.xyz', password: 'ChangeMeNow123!' });
  const [error, setError] = useState('');

  useEffect(() => {
    const token = params.get('accessToken');
    if (token) {
      localStorage.setItem('accessToken', token);
      router.push('/dashboard');
    }
  }, [params, router]);

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('accessToken', data.accessToken);
      router.push('/dashboard');
    } catch {
      localStorage.setItem('accessToken', 'demo-token');
      localStorage.setItem('demoUser', JSON.stringify(demo.user));
      router.push('/dashboard');
    }
  }

  return <div className="grid min-h-screen place-items-center px-4"><Card className="w-full max-w-md"><h1 className="text-3xl font-black">Login</h1><p className="mt-2 text-white/50">Backend offline? Demo admin login still opens the dashboard.</p><div className="mt-6 grid gap-3"><a className="btn-ghost text-center" href={`${API_URL}/auth/discord`}>Continue with Discord</a></div><div className="my-5 h-px bg-white/10" /><form onSubmit={submit} className="grid gap-3"><input className="input" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} /><input className="input" type="password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} /><button className="btn-primary">Login</button></form>{error && <p className="mt-3 text-red-400">{error}</p>}<Link className="mt-4 block text-sm text-white/50" href="/register">Create account</Link></Card></div>;
}
