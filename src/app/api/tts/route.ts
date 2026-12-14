import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const text = String(body.text ?? "").trim();
    const lang = String(body.lang ?? "id").trim() || "id";

    if (!text) {
      return NextResponse.json(
        { error: "Teks tidak boleh kosong." },
        { status: 400 }
      );
    }

    const clipped = text.slice(0, 200);
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(
      clipped
    )}&tl=${encodeURIComponent(lang)}&client=tw-ob`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    try {
      const res = await fetch(ttsUrl, {
        signal: controller.signal,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      });

      if (!res.ok) {
        return NextResponse.json({
          fallbackSpeech: true,
          text: clipped,
          message: "Menggunakan suara browser (Web Speech API).",
        });
      }

      const buf = Buffer.from(await res.arrayBuffer());
      const base64 = buf.toString("base64");

      return NextResponse.json({
        audioBase64: base64,
        mime: "audio/mpeg",
        text: clipped,
      });
    } catch {
      return NextResponse.json({
        fallbackSpeech: true,
        text: clipped,
        message: "Menggunakan suara browser (Web Speech API).",
      });
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses Text-to-Speech." },
      { status: 500 }
    );
  }
}
