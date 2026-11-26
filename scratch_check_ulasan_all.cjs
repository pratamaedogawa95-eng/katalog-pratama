const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const env = fs.readFileSync('.env.local', 'utf8');
const getVal = (name) => {
  const match = env.match(new RegExp(`^${name}=(.*)$`, 'm'));
  return match ? match[1].trim().replace(/^['"]|['"]$/g, '') : null;
};
const supabase = createClient(getVal('SUPABASE_URL'), getVal('SUPABASE_SECRET_KEY'));

async function run() {
  const { data: ulasan, error } = await supabase.from('ulasan').select('*');
  console.log('All ulasan in DB:', ulasan, 'Error:', error);
}
run();

