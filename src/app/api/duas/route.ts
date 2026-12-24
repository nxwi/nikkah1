import { NextRequest, NextResponse } from "next/server";
import clientPromise, { isMongoConfigured } from "@/lib/mongodb";

export interface DuaMetadata {
  location?: {
    city?: string;
    region?: string;
    country?: string;
    latitude?: string;
    longitude?: string;
  };
  device?: {
    type?: string;
    os?: string;
    browser?: string;
    screen?: string;
    viewport?: string;
    timezone?: string;
    language?: string;
  };
}

export interface DuaItem {
  id: string;
  message: string;
  author: string;
  status: string;
  createdAt?: string;
  ip?: string;
  userAgent?: string;
  meta?: DuaMetadata;
}

const DUAS_PER_PAGE = 20;
const MAX_DUAS_PER_IP_PER_HOUR = 5;

function parseUserAgent(ua: string) {
  let browser = "Unknown Browser";
  let os = "Unknown OS";
  let deviceType = "Desktop";

  if (!ua || ua === "unknown") return { browser, os, deviceType };

  // Device type
  if (/ipad|tablet|playbook|silk/i.test(ua)) {
    deviceType = "Tablet";
  } else if (/mobile|android|iphone|ipod|blackberry|iemobile|opera mini/i.test(ua)) {
    deviceType = "Mobile";
  }

  // OS detection
  if (/iphone|ipad|ipod/i.test(ua)) {
    const match = ua.match(/OS (\d+[._]\d+([._]\d+)?)/i);
    os = match ? `iOS ${match[1].replace(/_/g, ".")}` : "iOS";
  } else if (/android/i.test(ua)) {
    const match = ua.match(/Android\s*([0-9.]+)/i);
    os = match ? `Android ${match[1]}` : "Android";
  } else if (/macintosh|mac os x/i.test(ua)) {
    os = "macOS";
  } else if (/windows nt/i.test(ua)) {
    os = "Windows";
  } else if (/linux/i.test(ua)) {
    os = "Linux";
  }

  // Browser / In-App detection
  if (/instagram/i.test(ua)) {
    browser = "Instagram App";
  } else if (/whatsapp/i.test(ua)) {
    browser = "WhatsApp";
  } else if (/fbav|fban/i.test(ua)) {
    browser = "Facebook App";
  } else if (/edg\//i.test(ua)) {
    browser = "Edge";
  } else if (/samsungbrowser/i.test(ua)) {
    browser = "Samsung Internet";
  } else if (/chrome|crios/i.test(ua) && !/opr|opera|edge/i.test(ua)) {
    browser = "Chrome";
  } else if (/safari/i.test(ua) && !/chrome|crios|android/i.test(ua)) {
    browser = "Safari";
  } else if (/firefox|fxios/i.test(ua)) {
    browser = "Firefox";
  }

  return { browser, os, deviceType };
}

// In-memory fallback if MongoDB is not configured
let localMemoryDuas: DuaItem[] = [];

// In-memory rate limiter (works even without MongoDB)
const ipSubmissionLog: Map<string, number[]> = new Map();

/**
 * Extract the client's real IP address from request headers.
 * Checks common proxy/CDN headers in priority order.
 */
function getClientIp(request: NextRequest): string {
  // Vercel / Cloudflare / common reverse proxies
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    // x-forwarded-for can be "client, proxy1, proxy2" — take the first
    return forwarded.split(",")[0].trim();
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();

  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  return "unknown";
}

/**
 * Check if an IP has exceeded the rate limit.
 * Returns true if the IP should be blocked.
 */
function isRateLimited(ip: string): boolean {
  if (ip === "unknown") return false; // can't rate-limit unknown IPs

  const now = Date.now();
  const oneHourAgo = now - 60 * 60 * 1000;

  const timestamps = ipSubmissionLog.get(ip) || [];
  // Prune old entries
  const recent = timestamps.filter((t) => t > oneHourAgo);
  ipSubmissionLog.set(ip, recent);

  return recent.length >= MAX_DUAS_PER_IP_PER_HOUR;
}

/**
 * Record a submission timestamp for an IP.
 */
function recordSubmission(ip: string): void {
  const timestamps = ipSubmissionLog.get(ip) || [];
  timestamps.push(Date.now());
  ipSubmissionLog.set(ip, timestamps);
}

// ─── GET /api/duas?page=1 ───────────────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const skip = (page - 1) * DUAS_PER_PAGE;

    if (!isMongoConfigured() || !clientPromise) {
      // In-memory fallback with simple pagination
      const total = localMemoryDuas.length;
      const paginated = localMemoryDuas.slice(skip, skip + DUAS_PER_PAGE);
      return NextResponse.json({
        duas: paginated,
        page,
        totalCount: total,
        totalPages: Math.ceil(total / DUAS_PER_PAGE) || 1,
        isConfigured: false,
        message:
          "Add your MongoDB username in .env.local to connect directly to Atlas.",
      });
    }

    const client = await clientPromise;
    const db = client.db("wedding");
    const collection = db.collection("duas");

    // Get total count for pagination metadata
    const totalCount = await collection.countDocuments();

    const docs = await collection
      .find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(DUAS_PER_PAGE)
      .toArray();

    const duas: DuaItem[] = docs.map((doc) => ({
      id: doc._id.toString(),
      message: doc.message,
      author: doc.author,
      status: doc.status || "DUA ACCEPTED",
      createdAt: doc.createdAt
        ? new Date(doc.createdAt).toISOString()
        : undefined,
    }));

    return NextResponse.json({
      duas,
      page,
      totalCount,
      totalPages: Math.ceil(totalCount / DUAS_PER_PAGE),
      isConfigured: true,
    });
  } catch (error) {
    console.error("MongoDB GET duas error:", error);
    return NextResponse.json({
      duas: localMemoryDuas.slice(0, DUAS_PER_PAGE),
      page: 1,
      totalCount: localMemoryDuas.length,
      totalPages: Math.ceil(localMemoryDuas.length / DUAS_PER_PAGE),
      isConfigured: false,
      error: "Could not fetch from MongoDB, showing in-memory data.",
    });
  }
}

// ─── POST /api/duas ─────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    // ── Extract sender identity ──
    const ip = getClientIp(request);
    const userAgent = request.headers.get("user-agent") || "unknown";

    // ── Rate limit check ──
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error: "You have sent too many blessings recently. Please try again later.",
          retryAfterMinutes: 60,
        },
        { status: 429 }
      );
    }

    // ── Parse & validate body ──
    const body = await request.json();
    const { author, message, clientInfo } = body;

    if (
      !author ||
      !message ||
      typeof author !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { error: "Author and message are required." },
        { status: 400 }
      );
    }

    const trimmedAuthor = author.trim().slice(0, 100);
    const trimmedMessage = message.trim().slice(0, 1000);

    if (!trimmedAuthor || !trimmedMessage) {
      return NextResponse.json(
        { error: "Author and message cannot be empty." },
        { status: 400 }
      );
    }

    // Basic spam guard: reject very short messages
    if (trimmedMessage.length < 5) {
      return NextResponse.json(
        { error: "Please write a more meaningful blessing." },
        { status: 400 }
      );
    }

    // ── Parse Geolocation & Device Details ──
    const parsedUa = parseUserAgent(userAgent);
    
    // Vercel Geolocation headers
    const rawCity = request.headers.get("x-vercel-ip-city");
    const city = rawCity ? decodeURIComponent(rawCity) : undefined;
    const region = request.headers.get("x-vercel-ip-country-region") || undefined;
    const country = request.headers.get("x-vercel-ip-country") || undefined;
    const latitude = request.headers.get("x-vercel-ip-latitude") || undefined;
    const longitude = request.headers.get("x-vercel-ip-longitude") || undefined;

    const meta: DuaMetadata = {
      location: {
        city: city || undefined,
        region: region || undefined,
        country: country || undefined,
        latitude: latitude || undefined,
        longitude: longitude || undefined,
      },
      device: {
        type: clientInfo?.deviceType || parsedUa.deviceType,
        os: parsedUa.os,
        browser: parsedUa.browser,
        screen: typeof clientInfo?.screen === "string" ? clientInfo.screen : undefined,
        viewport: typeof clientInfo?.viewport === "string" ? clientInfo.viewport : undefined,
        timezone: typeof clientInfo?.timezone === "string" ? clientInfo.timezone : undefined,
        language: typeof clientInfo?.language === "string" ? clientInfo.language : request.headers.get("accept-language")?.split(",")[0] || undefined,
      },
    };

    // ── Record rate limit ──
    recordSubmission(ip);

    const now = new Date();
    const newEntry: DuaItem = {
      id: Date.now().toString(),
      author: trimmedAuthor,
      message: trimmedMessage,
      status: "DUA ACCEPTED",
      createdAt: now.toISOString(),
      ip,
      userAgent,
      meta,
    };

    // ── In-memory fallback ──
    if (!isMongoConfigured() || !clientPromise) {
      localMemoryDuas = [newEntry, ...localMemoryDuas];
      return NextResponse.json({
        success: true,
        dua: {
          id: newEntry.id,
          author: newEntry.author,
          message: newEntry.message,
          status: newEntry.status,
          createdAt: newEntry.createdAt,
        },
        isConfigured: false,
        note: "Saved in memory. Update <db_username> in .env.local to persist permanently in MongoDB Atlas.",
      });
    }

    // ── Persist to MongoDB ──
    const client = await clientPromise;
    const db = client.db("wedding");
    const collection = db.collection("duas");

    const result = await collection.insertOne({
      author: trimmedAuthor,
      message: trimmedMessage,
      status: "DUA ACCEPTED",
      createdAt: now,
      ip,
      userAgent,
      meta,
    });

    newEntry.id = result.insertedId.toString();

    // Return dua without ip/userAgent/meta to the client (privacy)
    return NextResponse.json({
      success: true,
      dua: {
        id: newEntry.id,
        author: newEntry.author,
        message: newEntry.message,
        status: newEntry.status,
        createdAt: newEntry.createdAt,
      },
      isConfigured: true,
    });
  } catch (error) {
    console.error("MongoDB POST dua error:", error);
    return NextResponse.json(
      { error: "Failed to save Dua." },
      { status: 500 }
    );
  }
}
