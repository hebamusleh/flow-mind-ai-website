import type { APIRoute } from 'astro';
import { getWaitlist } from '../../../lib/waitlist';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const ADMIN_PASSWORD = import.meta.env.ADMIN_PASSWORD ?? 'admin123';
  const pw = url.searchParams.get('pw');

  if (pw !== ADMIN_PASSWORD) {
    return new Response('Unauthorized', { status: 401 });
  }

  const entries = await getWaitlist();

  const rows = [
    ['Position', 'Name', 'Email', 'Company', 'Team Size', 'Joined At'],
    ...entries.map((e, i) => [
      i + 1,
      e.name,
      e.email,
      e.company || '',
      e.team_size || '',
      new Date(e.joined_at).toISOString(),
    ]),
  ];

  const csv = rows
    .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="waitlist.csv"',
    },
  });
};
