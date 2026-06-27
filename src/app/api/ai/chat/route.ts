import { NextRequest } from "next/server";
import { getServerSession } from "@/lib/auth";
import { chatStream } from "@/lib/ai";

export async function POST(req: NextRequest) {
  const session = await getServerSession();
  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { messages } = await req.json();
  if (!messages || !Array.isArray(messages)) {
    return new Response("Invalid request: messages array required", { status: 400 });
  }

  try {
    const stream = await chatStream(session.user.id, messages);

    // Convert Anthropic stream to ReadableStream for SSE
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const event of stream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            const chunk = JSON.stringify({ text: event.delta.text }) + "\n";
            controller.enqueue(encoder.encode(chunk));
          }
        }
        controller.enqueue(encoder.encode(JSON.stringify({ done: true }) + "\n"));
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 402, headers: { "Content-Type": "application/json" } }
    );
  }
}
