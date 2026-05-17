import Link from 'next/link';
import Card from '../../components/Card';

export default function Register() {
  return <div className="grid min-h-screen place-items-center px-4"><Card className="w-full max-w-md"><h1 className="text-3xl font-black">Create Account</h1><div className="mt-6 grid gap-3"><input className="input" placeholder="Name" /><input className="input" placeholder="Email" /><input className="input" placeholder="Password" type="password" /><button className="btn-primary">Register</button></div><Link className="mt-4 block text-sm text-white/50" href="/login">Already have account?</Link></Card></div>;
}
