import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Ashiqa & Nihal — Open Invitation";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const bgBuffer = await readFile(
    join(process.cwd(), "public/bgimages/hero-bg.png")
  );
  const bgSrc = `data:image/png;base64,${bgBuffer.toString("base64")}`;

  const dots = [0, 45, 90, 135, 180, 225, 270, 315];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          backgroundColor: "#FAF8F3",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Background Royal Arches Image */}
        <img
          src={bgSrc}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.85,
          }}
        />

        {/* Soft Ivory Atmospheric Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(to bottom, rgba(250,248,243,0.35), rgba(250,248,243,0.1), rgba(250,248,243,0.85))",
          }}
        />

        {/* Ambient Ripple Circles */}
        <div
          style={{
            position: "absolute",
            width: 440,
            height: 440,
            borderRadius: 9999,
            border: "1px solid rgba(197, 209, 189, 0.35)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 560,
            height: 560,
            borderRadius: 9999,
            border: "1px solid rgba(168, 184, 158, 0.25)",
            display: "flex",
          }}
        />

        {/* Central Invitation Seal */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 340,
            height: 340,
            borderRadius: 9999,
            padding: 10,
            background:
              "linear-gradient(135deg, #F5EFEB 0%, #FFFFFF 50%, #ECE5DA 100%)",
            boxShadow: "0 24px 60px rgba(27, 36, 28, 0.14)",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 9999,
              background: "linear-gradient(to bottom, #FFFFFF, #FAF8F3)",
              border: "2px solid rgba(197, 209, 189, 0.55)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              padding: 24,
            }}
          >
            {/* Inner Ornamental Rings */}
            <div
              style={{
                position: "absolute",
                inset: 14,
                borderRadius: 9999,
                border: "1px solid rgba(197, 209, 189, 0.4)",
                display: "flex",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 34,
                borderRadius: 9999,
                border: "1px dashed rgba(212, 175, 55, 0.3)",
                display: "flex",
              }}
            />

            {/* Decorative Dots */}
            {dots.map((deg) => (
              <div
                key={deg}
                style={{
                  position: "absolute",
                  width: 6,
                  height: 6,
                  borderRadius: 9999,
                  backgroundColor: "rgba(197, 209, 189, 0.55)",
                  top: `${50 + 44 * Math.sin((deg * Math.PI) / 180)}%`,
                  left: `${50 + 44 * Math.cos((deg * Math.PI) / 180)}%`,
                  transform: "translate(-50%, -50%)",
                  display: "flex",
                }}
              />
            ))}

            {/* Seal Text */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: "0.28em",
                  color: "#8C733E",
                  textTransform: "uppercase",
                  marginBottom: 10,
                  fontFamily: "sans-serif",
                  fontWeight: 600,
                }}
              >
                THE NIKKAH OF
              </div>
              <div
                style={{
                  fontSize: 32,
                  color: "#1B241C",
                  fontWeight: 700,
                  lineHeight: 1.15,
                }}
              >
                Ashiqa &amp; Nihal
              </div>
              <div
                style={{
                  width: 48,
                  height: 1,
                  backgroundColor: "rgba(212, 175, 55, 0.7)",
                  marginTop: 14,
                  marginBottom: 14,
                  display: "flex",
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: "0.24em",
                  color: "#7A8B6F",
                  textTransform: "uppercase",
                  fontFamily: "sans-serif",
                  fontWeight: 700,
                }}
              >
                OPEN INVITATION
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Callout */}
        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: 9999,
              backgroundColor: "#7A8B6F",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 13,
              letterSpacing: "0.22em",
              color: "#55524A",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            25 JANUARY 2027 · K-HILLS, KOZHIKODE
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
