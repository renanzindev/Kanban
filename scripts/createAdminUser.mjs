import { createClient } from '@supabase/supabase-js';

function getArg(flag) {
  const idx = process.argv.indexOf(flag);
  if (idx === -1) return undefined;
  return process.argv[idx + 1];
}

const email = getArg('--email');
const password = getArg('--password');

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('Missing env: REACT_APP_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

if (!email || !password) {
  console.error('Usage: node scripts/createAdminUser.mjs --email <email> --password <password>');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function main() {
  const { data: created, error: createErr } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (createErr) {
    console.error('Error creating user:', createErr.message);
    process.exit(1);
  }

  const userId = created.user?.id;
  if (!userId) {
    console.error('User created but no id returned');
    process.exit(1);
  }

  const { error: upsertErr } = await supabase.from('users').upsert({ id: userId, role: 'admin' });
  if (upsertErr) {
    console.error('Error setting admin role:', upsertErr.message);
    process.exit(1);
  }

  console.log('Admin user created and promoted:', { email, id: userId });
}

main();


