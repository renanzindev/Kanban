import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    if (!email || !password) {
      setError('Preencha email e senha.');
      setLoading(false);
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setLoading(false);
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    if (!email || !password) {
      setError('Preencha email e senha para criar a conta.');
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres.');
      setLoading(false);
      return;
    }
    const { data, error } = await supabase.auth.signUp({ 
      email, 
      password,
      options: { 
        emailRedirectTo: window.location.origin,
        data: {
          full_name: fullName || email.split('@')[0]
        }
      }
    });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    if (data?.user) {
      // O perfil agora é criado automaticamente por trigger no banco
      setSuccess('Conta criada com sucesso! Você pode fazer login agora.');
      // Limpa o formulário após sucesso
      setEmail('');
      setPassword('');
      setFullName('');
      // Volta para tela de login após 2 segundos
      setTimeout(() => {
        setIsSignUp(false);
        setSuccess('');
      }, 2000);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white w-full max-w-sm p-6 rounded shadow space-y-4">
        <h1 className="text-xl font-semibold text-gray-800 text-center">
          {isSignUp ? 'Criar Conta' : 'Entrar'}
        </h1>

        {!isSignUp ? (
          // Formulário de Login
          <form onSubmit={handleSignIn} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded px-3 py-2"
              required
            />
            {error && <div className="text-red-600 text-sm">{error}</div>}
            {success && <div className="text-green-600 text-sm">{success}</div>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white rounded py-2 hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
            <div className="text-center text-sm text-gray-600">
              Não tem uma conta?{' '}
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(true);
                  setError('');
                  setSuccess('');
                  setEmail('');
                  setPassword('');
                }}
                className="text-blue-600 hover:text-blue-700 underline"
              >
                Criar conta
              </button>
            </div>
          </form>
        ) : (
          // Formulário de Cadastro
          <form onSubmit={handleSignUp} className="space-y-4">
            <input
              type="text"
              placeholder="Nome completo (opcional)"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              type="password"
              placeholder="Senha (mínimo 6 caracteres)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded px-3 py-2"
              required
            />
            {error && <div className="text-red-600 text-sm">{error}</div>}
            {success && <div className="text-green-600 text-sm">{success}</div>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white rounded py-2 hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? 'Criando conta...' : 'Criar conta'}
            </button>
            <div className="text-center text-sm text-gray-600">
              Já tem uma conta?{' '}
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(false);
                  setError('');
                  setSuccess('');
                  setEmail('');
                  setPassword('');
                  setFullName('');
                }}
                className="text-blue-600 hover:text-blue-700 underline"
              >
                Fazer login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;


