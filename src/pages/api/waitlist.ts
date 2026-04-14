import type { APIRoute } from 'astro';
import { addToWaitlist } from '../../lib/waitlist';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON' }, 400);
  }

  const { name, email, company = '', teamSize = '' } = body as Record<string, string>;

  if (!name?.trim() || !email?.trim()) {
    return json({ error: 'Name and email are required' }, 400);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return json({ error: 'Invalid email address' }, 400);
  }

  try {
    const position = await addToWaitlist({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
      teamSize: teamSize.trim(),
    });
    return json({ success: true, position }, 200);
  } catch (err) {
    if (err instanceof Error && err.message === 'DUPLICATE') {
      return json({ error: 'This email is already on the waitlist' }, 409);
    }
    console.error('Waitlist error:', err);
    return json({ error: 'Server error. Please try again.' }, 500);
  }
};

function json(data: object, status: number) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
