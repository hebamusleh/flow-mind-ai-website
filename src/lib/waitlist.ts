const SUPABASE_URL = import.meta.env.SUPABASE_URL as string;
const SUPABASE_KEY = import.meta.env.SUPABASE_ANON_KEY as string;

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_KEY,
    'Authorization': `Bearer ${SUPABASE_KEY}`,
  };
}

export interface WaitlistEntry {
  id: number;
  name: string;
  email: string;
  company: string;
  team_size: string;
  joined_at: string;
}

export async function addToWaitlist(data: {
  name: string;
  email: string;
  company: string;
  teamSize: string;
}): Promise<number> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/waitlist`, {
    method: 'POST',
    headers: { ...authHeaders(), 'Prefer': 'return=representation' },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      company: data.company,
      team_size: data.teamSize,
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    if (err.code === '23505') throw new Error('DUPLICATE');
    throw new Error('DB_ERROR');
  }

  const [row]: WaitlistEntry[] = await res.json();
  return row.id;
}

export async function getWaitlist(): Promise<WaitlistEntry[]> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/waitlist?select=*&order=joined_at.asc`,
    { headers: authHeaders() }
  );
  if (!res.ok) return [];
  return res.json();
}
