import type { APIRoute } from 'astro';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

export const prerender = false;

export const GET: APIRoute = ({ url }) => {
  const ADMIN_PASSWORD = import.meta.env.ADMIN_PASSWORD ?? 'admin123';
  const pw = url.searchParams.get('pw');

  if (pw !== ADMIN_PASSWORD) {
    return new Response('Unauthorized', { status: 401 });
  }

  const filePath = join(process.cwd(), 'data', 'waitlist.json');
  const entries = existsSync(filePath)
    ? JSON.parse(readFileSync(filePath, 'utf-8'))
    : [];

  const rows = [
    ['Position', 'Name', 'Email', 'Company', 'Team Size', 'Joined At'],
    ...entries.map((e: any) => [
      e.position,
      e.name,
      e.email,
      e.company || '',
      e.teamSize || '',
      new Date(e.joinedAt).toISOString(),
    ]),
  ];

  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');

  return new Response(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="waitlist.csv"',
    },
  });
};
