export default async (req) => {
  if (req.method !== "POST") return new Response(null, { status: 405 });

  const { name, email, message } = await req.json();
  if (!name || !email || !message) return new Response(null, { status: 400 });

  const token = Netlify.env.get("TELEGRAM_BOT_TOKEN");
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: Netlify.env.get("TELEGRAM_CHAT_ID"),
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    }),
  });

  return new Response(null, { status: res.ok ? 200 : 502 });
};

export const config = { path: "/api/send-message" };
