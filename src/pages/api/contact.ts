import type { APIRoute } from 'astro';

export const prerender = false;

// Messages land in a Google Form in my own account, which emails me about each one.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScX1J5Gx6k72vyZlFY5aRZaKn7VkK5XvOvms7m6XCaeHLVBZQ/formResponse';
const FIELD = { name: 'entry.241784390', email: 'entry.1886938833', message: 'entry.1312258968' };

const reply = (ok: boolean, status: number) =>
  new Response(JSON.stringify({ ok }), { status, headers: { 'content-type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return reply(false, 400);
  }
  const text = (key: string, max: number) => (typeof data?.[key] === 'string' ? (data[key] as string).trim().slice(0, max) : '');
  const name = text('name', 120);
  const email = text('email', 200);
  const message = text('message', 5000);

  // People never see this field, so only bots fill it in.
  if (text('website', 100)) return reply(true, 200);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(false, 400);

  const body = new URLSearchParams({ [FIELD.name]: name, [FIELD.email]: email, [FIELD.message]: message });
  try {
    const res = await fetch(FORM, { method: 'POST', body });
    // The form's own page comes back if an answer was refused; it carries the question ids.
    const accepted = res.ok && !(await res.text()).includes('1312258968');
    return reply(accepted, accepted ? 200 : 502);
  } catch {
    return reply(false, 502);
  }
};
