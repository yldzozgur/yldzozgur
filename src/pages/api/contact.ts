import type { APIRoute } from 'astro';

export const prerender = false;

// Each message is emailed to me through Resend, and a copy is kept in a Google Form in my own account.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScX1J5Gx6k72vyZlFY5aRZaKn7VkK5XvOvms7m6XCaeHLVBZQ/formResponse';
const FIELD = { name: 'entry.241784390', email: 'entry.1886938833', message: 'entry.1312258968' };

const INBOX = 'ozgur@yldzozgur.com';
const SENDER = 'yldzozgur.com <messages@send.yldzozgur.com>';

type Message = { name: string; email: string; message: string };

// Reply-To is the visitor, so answering the email answers them.
async function sendEmail(key: string | undefined, { name, email, message }: Message) {
  if (!key) return false;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: SENDER,
        to: [INBOX],
        reply_to: email,
        subject: `Message from ${name.replace(/\s+/g, ' ')} on yldzozgur.com`,
        text: `${message}\n\n${name}\n${email}`,
      }),
    });
    if (!res.ok) console.error('resend', res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error('resend', error);
    return false;
  }
}

async function saveCopy({ name, email, message }: Message) {
  const body = new URLSearchParams({ [FIELD.name]: name, [FIELD.email]: email, [FIELD.message]: message });
  try {
    const res = await fetch(FORM, { method: 'POST', body });
    // The form's own page comes back if an answer was refused; it carries the question ids.
    return res.ok && !(await res.text()).includes('1312258968');
  } catch {
    return false;
  }
}

const reply = (ok: boolean, status: number) =>
  new Response(JSON.stringify({ ok }), { status, headers: { 'content-type': 'application/json' } });

export const POST: APIRoute = async ({ request, locals }) => {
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

  const key = (locals as any).runtime?.env?.RESEND_API_KEY as string | undefined;
  const [emailed, saved] = await Promise.all([sendEmail(key, { name, email, message }), saveCopy({ name, email, message })]);
  return emailed || saved ? reply(true, 200) : reply(false, 502);
};
