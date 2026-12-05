import PostalMime from "postal-mime";

interface Env {
  INBOX: KVNamespace;
}

interface EmailMessageLike {
  from: string;
  to: string | string[];
  raw: ReadableStream<Uint8Array>;
}

interface ParsedEmail {
  from?: { text?: string };
  subject?: string;
  date?: string;
  text?: string;
  messageId?: string;
}

const parser = new PostalMime();
const MAX_TEXT = 50000;

export default {
  async email(message: EmailMessageLike, env: Env): Promise<void> {
    const recipients = Array.isArray(message.to) ? message.to : [message.to];
    const to = recipients.filter(Boolean).join(",");

    let parsed: ParsedEmail = {};
    try {
      const raw = new Uint8Array(await new Response(message.raw).arrayBuffer());
      parsed = (await parser.parse(raw)) as ParsedEmail;
    } catch {
      // keep delivery metadata even if MIME parsing fails
    }

    const record = {
      id: crypto.randomUUID(),
      from: parsed.from?.text ?? message.from ?? "",
      to,
      subject: parsed.subject ?? "",
      date: parsed.date ?? new Date().toISOString(),
      text: (parsed.text ?? "").slice(0, MAX_TEXT),
      message_id: parsed.messageId ?? "",
      received_at: new Date().toISOString(),
    };

    const ts = Date.now().toString().padStart(13, "0");
    const key = `email:${to}:${ts}:${record.id}`;
    await env.INBOX.put(key, JSON.stringify(record));
  },
};
