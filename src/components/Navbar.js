import React from 'react';
import avatarPerfil from '../assets/perfil.jpeg';
import { supabase } from '../supabaseClient';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 flex justify-between items-center px-6 py-3">
      {/* Logo ou Nome */}
      <div className="flex items-center">
        <span className="text-xl font-semibold text-gray-800">Splints</span>
      </div>

      {/* Ações e Perfil */}
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Buscar..."
          className="border rounded-md px-2 py-1 text-sm"
        />
        <div className="flex items-center gap-2">
          <img
            src={avatarPerfil}
            alt="Usuário"
            className="w-8 h-8 rounded-full"
          />
          <button
            onClick={() => supabase.auth.signOut()}
            className="text-sm text-gray-600 hover:text-gray-900"
          >
            Sair
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
