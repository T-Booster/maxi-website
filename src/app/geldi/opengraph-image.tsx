import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { code, site } from "@/geldi/lib/content";

export const alt = "Eric English — The Blueprint, my journey & code ERIC";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadDisplayFont() {
  try {
    const data = await readFile(path.join(process.cwd(), "src/geldi/fonts/BebasNeue-Regular.ttf"));
    return [{ name: "Bebas Neue", data, style: "normal" as const, weight: 400 as const }];
  } catch {
    return [];
  }
}

export default async function OpenGraphImage() {
  const fonts = await loadDisplayFont();
  const display = fonts.length ? "Bebas Neue" : "sans-serif";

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
          background: "#ffffff",
          color: "#0a0a0a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#ff5a1f",
            fontWeight: 700,
          }}
        >
          YoungLA athlete · FunFit co-founder · Fredericton → Arizona
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: display,
              fontSize: fonts.length ? 220 : 150,
              fontWeight: fonts.length ? 400 : 800,
              lineHeight: 0.9,
              letterSpacing: fonts.length ? 4 : -4,
            }}
          >
            ERIC ENGLISH
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#5c5c5c" }}>
            {`The Blueprint, out now · Code ${code.value} for YoungLA, Prozis & FunFit`}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            color: "#5c5c5c",
          }}
        >
          <span>{site.handle}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 14, color: "#0a0a0a", fontWeight: 700 }}>
            <span style={{ width: 14, height: 14, borderRadius: 999, background: "#ff5a1f" }} />
            <span>{`CODE ${code.value} · ${code.younglaPercent.toUpperCase()} YOUNGLA`}</span>
          </span>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
