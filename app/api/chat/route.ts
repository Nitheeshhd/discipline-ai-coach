import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const lastMessage = messages[messages.length - 1].content;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `
You are an extremely strict discipline coach.
You are harsh, direct, and brutally honest.
You do not tolerate laziness or excuses.
Keep answers short and powerful.
`,
          },
          {
            role: "user",
            content: lastMessage,
          },
        ],
      }),
    });

    const data = await response.json();

    console.log("OPENROUTER RESPONSE:", JSON.stringify(data, null, 2));

    // 🔥 If API error, show it
    if (data.error) {
      return NextResponse.json({
        reply: "API Error: " + data.error.message,
      });
    }

    // 🔥 Safe parsing
    let reply = "No response from AI.";

    if (data.choices && data.choices.length > 0) {
      const message = data.choices[0].message;

      if (typeof message?.content === "string") {
        reply = message.content;
      } else if (Array.isArray(message?.content)) {
        reply = message.content.map((c: any) => c.text || "").join("");
      }
    }

    return NextResponse.json({ reply });

  } catch (error) {
    console.error("ERROR:", error);

    return NextResponse.json({
      reply: "Server error occurred.",
    });
  }
}