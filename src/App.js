import React, { useEffect, useState } from 'react';
import KanbanBoard from './components/KanbanBoard';
import Navbar from './components/Navbar';
import Login from './components/Login';
import { supabase } from './supabaseClient';

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      // Garante que o perfil exista após autenticar (inclusive após signup com confirm-email OFF)
      const userId = newSession?.user?.id;
      if (userId) {
        supabase.from('users').upsert({ id: userId, role: 'member' });
      }
    });
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  if (!session) {
    return <Login />;
  }

  return (
    <div className="h-screen">
      <Navbar />
      <div className="pt-16 bg-gray-100 h-full">
        <KanbanBoard />
      </div>
    </div>
  );
}

export default App;
