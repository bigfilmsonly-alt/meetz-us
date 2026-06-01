import { ImageResponse } from "next/og";
import { getCreatorByHandle, formatPrice, getMinPrice, CREATORS } from "@/lib/data";

export const alt = "Creator profile on meetz.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage(props: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await props.params;
  const creator = getCreatorByHandle(handle);

  if (!creator) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0B0908",
            color: "#F4ECDE",
            fontSize: 48,
            fontFamily: "serif",
          }}
        >
          meetz.
        </div>
      ),
      { ...size }
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #0B0908 0%, #181410 50%, #0B0908 100%)",
          padding: "60px",
          position: "relative",
        }}
      >
        {/* Gold accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "linear-gradient(90deg, #9C7726, #E8CE94, #C9A24B, #9C7726)",
          }}
        />

        {/* Avatar circle */}
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: creator.gradient,
            color: "rgba(244,236,224,0.9)",
            fontSize: 48,
            fontFamily: "serif",
            marginBottom: 30,
            border: "3px solid rgba(201,162,75,0.3)",
          }}
        >
          {creator.initials}
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: 52,
            fontFamily: "serif",
            color: "#F4ECDE",
            fontWeight: 600,
            marginBottom: 10,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          {creator.name}
          {/* Verified dot */}
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #E8CE94, #C9A24B)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              color: "#0B0908",
              fontWeight: 700,
            }}
          >
            ✓
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 24,
            color: "#A2937A",
            marginBottom: 24,
            textAlign: "center",
            maxWidth: 800,
          }}
        >
          {creator.headline}
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: 40,
            marginBottom: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#C9A24B", fontSize: 20 }}>
            ★ {creator.rating}
          </div>
          <div style={{ color: "#A2937A", fontSize: 20 }}>
            {creator.reviewCount} reviews
          </div>
          <div style={{ color: "#A2937A", fontSize: 20 }}>
            From {formatPrice(getMinPrice(creator))}
          </div>
        </div>

        {/* Brand */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            fontSize: 28,
            fontFamily: "serif",
            fontWeight: 700,
            background: "linear-gradient(135deg, #E8CE94, #C9A24B)",
            backgroundClip: "text",
            color: "#C9A24B",
          }}
        >
          meetz.
        </div>
      </div>
    ),
    { ...size }
  );
}
