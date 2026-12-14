import { NextResponse } from "next/server";
import dns from "dns/promises";
import net from "net";

export const dynamic = "force-dynamic";

function measureTcpLatency(host: string, port: number, timeoutMs = 2500): Promise<number> {
  return new Promise((resolve) => {
    const start = performance.now();
    const socket = net.createConnection({ host, port });
    let settled = false;

    const done = (ms: number) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(ms);
    };

    socket.setTimeout(timeoutMs);
    socket.on("connect", () => {
      const elapsed = Math.round((performance.now() - start) * 100) / 100;
      done(elapsed);
    });
    socket.on("timeout", () => done(-1));
    socket.on("error", () => done(-1));
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    let targetUrl = String(body.url ?? "").trim();

    if (!targetUrl) {
      return NextResponse.json(
        { error: "Masukkan URL atau nama domain target terlebih dahulu." },
        { status: 400 }
      );
    }

    if (!/^(?:f|ht)tps?:\/\//i.test(targetUrl)) {
      targetUrl = `https://${targetUrl}`;
    }

    let parsed: URL;
    try {
      parsed = new URL(targetUrl);
    } catch {
      return NextResponse.json(
        { error: "Domain tidak valid. Contoh yang benar: github.com atau google.com" },
        { status: 400 }
      );
    }

    const domain = parsed.hostname;
    if (!domain || !domain.includes(".")) {
      return NextResponse.json(
        { error: "Domain tidak valid. Silakan masukkan URL publik yang benar." },
        { status: 400 }
      );
    }

    // Prevent scanning localhost / private network addresses
    if (
      domain === "localhost" ||
      /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|0\.)/.test(domain)
    ) {
      return NextResponse.json(
        { error: "Pemindaian dibatasi hanya untuk domain publik." },
        { status: 400 }
      );
    }

    // 1. DNS Resolution
    let ip = "Tidak terdeteksi";
    try {
      const lookup = await dns.lookup(domain);
      ip = lookup.address;
    } catch {
      return NextResponse.json(
        { error: `Domain "${domain}" gagal diresolusi melalui DNS.` },
        { status: 400 }
      );
    }

    // 2. TCP Latency measurement
    const port = parsed.protocol === "https:" ? 443 : 80;
    const latency = await measureTcpLatency(domain, port);

    // 3. HTTP Header Fingerprinting
    let httpCode = 0;
    let serverSoftware = "Hidden / Protected Header";
    let poweredBy = "-";
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(targetUrl, {
        method: "HEAD",
        redirect: "follow",
        signal: controller.signal,
        headers: { "User-Agent": "JaringanCerdasScanner/1.0" },
      });
      httpCode = res.status;
      serverSoftware =
        res.headers.get("server") ||
        res.headers.get("x-vercel-id")?.split(":")[0] ||
        "Hidden / Protected Header";
      poweredBy = res.headers.get("x-powered-by") || "-";
    } catch {
      httpCode = 0;
    } finally {
      clearTimeout(timer);
    }

    // 4. Rule-Based AI Scoring & Hardware Estimation (faithful to scanner.zip)
    let aiScore = 100;
    let predictedHardware = "Standard Cloud Instance (2 vCPU, 4GB RAM)";
    let networkQuality = "Excellent";

    if (latency > 300 || latency === -1) {
      aiScore -= 40;
      networkQuality = "Poor / High Congestion";
    } else if (latency > 150) {
      aiScore -= 20;
      networkQuality = "Moderate / Average";
    }

    const lowerServer = serverSoftware.toLowerCase();
    if (lowerServer.includes("cloudflare")) {
      predictedHardware = "Edge CDN Network (Distributed Global Proxy)";
    } else if (lowerServer.includes("vercel")) {
      predictedHardware = "Serverless Edge Compute Network (Global CDN)";
    } else if (lowerServer.includes("nginx") && latency > 0 && latency < 60) {
      predictedHardware =
        "High-Performance Dedicated Server (NVMe SSD, Optimized RAM)";
    } else if (lowerServer.includes("gws") || lowerServer.includes("google")) {
      predictedHardware = "Hyperscale Global Load-Balanced Infrastructure";
    } else if (httpCode >= 400 || httpCode === 0) {
      aiScore -= 30;
      predictedHardware = "Server Restricted / Firewall Protected";
    }

    return NextResponse.json({
      domain,
      ip,
      latency,
      http_code: httpCode,
      server_software: serverSoftware,
      powered_by: poweredBy,
      ai_score: Math.max(10, aiScore),
      network_quality: networkQuality,
      predicted_hardware: predictedHardware,
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memindai server target." },
      { status: 500 }
    );
  }
}
