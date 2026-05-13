import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { login } from '../features/auth/authSlice';
import { getErrorMessage } from '../utils/helpers';
export default function Login() { const dispatch = useDispatch(); const navigate = useNavigate(); const { loading, error, token } = useSelector((state) => state.auth); const [form, setForm] = useState({ email: '', password: '' }); useEffect(() => { if (token) navigate('/dashboard'); }, [token, navigate]); const submit = (e) => { e.preventDefault(); dispatch(login(form)); }; return <section className="mx-auto max-w-md px-4 py-16"><h1 className="text-4xl font-black">Login</h1><form onSubmit={submit} className="mt-8 grid gap-5 rounded-3xl bg-white p-6 shadow-soft"><Input id="email" label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /><Input id="password" label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />{error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{getErrorMessage(error)}</p>}<Button type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</Button><p className="text-sm text-slate-600">No account? <Link className="font-semibold text-brand-700" to="/register">Register</Link></p></form></section>; }
