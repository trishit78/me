import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/content";
import { socialImage } from "@/lib/site";

export const alt = socialImage.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const avatar = await readFile(join(process.cwd(), "public", profile.avatar));
  const portrait = `data:image/png;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", gap: 62, width: "100%", height: "100%", padding: 72, background: "#f7f7f5", color: "#202124" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", color: "#2556ad", fontSize: 26, marginBottom: 20 }}>Engineering portfolio</div>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.04, fontWeight: 700, letterSpacing: -4 }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 29, lineHeight: 1.25, marginTop: 20 }}>{profile.role}</div>
          <div style={{ display: "flex", fontSize: 23, lineHeight: 1.45, color: "#5e6067", marginTop: 13, maxWidth: 610 }}>Backend systems, full-stack applications, and AI-powered workflows</div>
        </div>
        <img src={portrait} alt="" width={296} height={296} style={{ borderRadius: 30, objectFit: "cover", border: "4px solid #c4d2ee" }} />
      </div>
    ),
    size,
  );
}
