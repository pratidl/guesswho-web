import React, { useState } from 'react';
import { LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';
import { loginAccount, registerAccount } from '../services/accountService.js';

export default function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (mode === 'register' && nickname.trim().length < 3) {
      setError('Nickname minimal 3 karakter.');
      return;
    }
    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }
    setLoading(true);
    try {
      const result = mode === 'register'
        ? await registerAccount({ email, password, nickname })
        : await loginAccount({ email, password });
      onAuthenticated(result);
    } catch (err) {
      const messages = {
        'auth/email-already-in-use': 'Email sudah terdaftar. Silakan login.',
        'auth/invalid-email': 'Format email tidak valid.',
        'auth/invalid-credential': 'Email atau password salah.',
        'auth/weak-password': 'Password minimal 6 karakter.',
        'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi nanti.'
      };
      setError(messages[err.code] || err.message || 'Autentikasi gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="account-page">
      <section className="account-card">
        <div className="account-icon">{mode === 'login' ? <LogIn /> : <UserPlus />}</div>
        <h1>{mode === 'login' ? 'Selamat Datang' : 'Buat Akun GuessWho'}</h1>
        <p>Masuk untuk menyimpan nickname dan skor tertinggimu.</p>
        <form onSubmit={submit} className="account-form">
          {mode === 'register' && <label>Nickname<input value={nickname} onChange={e => setNickname(e.target.value)} placeholder="Nama yang tampil di leaderboard" maxLength={24} required /></label>}
          <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nama@email.com" autoComplete="email" required /></label>
          <label>Password<div className="account-password"><input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimal 6 karakter" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required /><button type="button" onClick={() => setShowPassword(v => !v)} aria-label="Tampilkan password">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
          {error && <div className="account-error">{error}</div>}
          <button className="account-submit" disabled={loading}>{loading ? 'Memproses...' : mode === 'login' ? 'Login' : 'Daftar'}</button>
        </form>
        <div className="account-switch">{mode === 'login' ? 'Belum punya akun?' : 'Sudah punya akun?'} <button onClick={() => { setMode(v => v === 'login' ? 'register' : 'login'); setError(''); }}> {mode === 'login' ? 'Register' : 'Login'}</button></div>
      </section>
    </main>
  );
}
