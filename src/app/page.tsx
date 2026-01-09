export default function Home() {
  return (
    <main style={{ padding: 24, fontFamily: "system-ui" }}>
      <h1>Webhook WhatsApp OK</h1>
      <p>
        Este proyecto existe solo para recibir webhooks de Meta (WhatsApp Cloud API).
      </p>
      <p>
        Endpoint: <code>/api/whatsapp/webhook</code>
      </p>
    </main>
  );
}
