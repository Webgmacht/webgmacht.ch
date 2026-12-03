import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.slogan} Websites zum Fixpreis, online in 48 Stunden.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#f2f5fa",
          background:
            "radial-gradient(60% 75% at 50% 115%, #bfe4ff 0%, #3c96ff 22%, #105aff 45%, rgba(5,7,13,0) 75%), #05070d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={logoSrc} width={84} height={45} alt="" />
          <span style={{ fontSize: 40, fontWeight: 600 }}>{site.name}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{site.slogan}</span>
          <span style={{ marginTop: 28, fontSize: 36, color: "#c9d6ee" }}>
            Fixpreis ab CHF 990. Online in 48 Stunden.
          </span>
        </div>
      </div>
    ),
    size,
  );
}
