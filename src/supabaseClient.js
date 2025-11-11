import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

const missingEnv = !supabaseUrl || !supabaseAnonKey;

if (missingEnv) {
  // eslint-disable-next-line no-console
  console.error('Supabase env ausentes. Verifique .env.local', {
    REACT_APP_SUPABASE_URL_present: Boolean(supabaseUrl),
    REACT_APP_SUPABASE_ANON_KEY_present: Boolean(supabaseAnonKey),
  });
}

// Evita crash de runtime quando vars não estão definidas; expõe erros amigáveis ao usar auth
export const supabase = missingEnv
  ? {
      auth: {
        async getSession() {
          return { data: { session: null }, error: null };
        },
        onAuthStateChange() {
          return { data: { subscription: { unsubscribe() {} } } };
        },
        async signInWithPassword() {
          return { data: null, error: new Error('Variáveis do Supabase não configuradas (.env.local)') };
        },
        async signUp() {
          return { data: null, error: new Error('Variáveis do Supabase não configuradas (.env.local)') };
        },
        async signOut() {
          return { error: null };
        },
      },
      from() {
        return {
          async upsert() {
            return { data: null, error: new Error('Variáveis do Supabase não configuradas (.env.local)') };
          },
        };
      },
    }
  : createClient(supabaseUrl, supabaseAnonKey);


