import { createClient } from 'npm:@supabase/supabase-js';

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers':
          'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceRoleKey = Deno.env.get('SERVICE_ROLE_KEY')!;
  const mailtrapToken = Deno.env.get('MAILTRAP_API_TOKEN')!;

  const admin = createClient(supabaseUrl, serviceRoleKey);

  const authorization = request.headers.get('Authorization');

  const userClient = createClient(
    supabaseUrl,
    Deno.env.get('SUPABASE_ANON_KEY')!,
    { global: { headers: { Authorization: authorization! } } }
  );

  const { data: { user }, error: userError } =
    await userClient.auth.getUser();

  if (userError || !user) {
    return new Response('Unauthorized', { status: 401 });
  }

  const response = await fetch('https://send.api.mailtrap.io/api/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${mailtrapToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: {
        email: 'noreply@mail.ecopulse.dev',
        name: 'EcoPulse Submission',
      },
      to: [{ email: 'saiprasad.valada@gmail.com' }],
      subject: 'New EcoPulse submission',
      text: 'A new challenge submission was received.',
      html: `
        <p>A new challenge submission was received.</p>
      `,
    }),
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return new Response(
    JSON.stringify({ sent: true }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
});