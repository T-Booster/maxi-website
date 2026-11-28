import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { code, getCopy, partners, plan, site, type Lang } from "@/geldi/lib/content";

export const ogSize = { width: 1200, height: 630 };

async function loadDisplayFont() {
  try {
    const data = await readFile(path.join(process.cwd(), "src/geldi/fonts/BebasNeue-Regular.ttf"));
    return [{ name: "Bebas Neue", data, style: "normal" as const, weight: 400 as const }];
  } catch {
    return [];
  }
}

/** The share card for one language (served at /geldi/opengraph-image and /geldi/fr/opengraph-image). */
export async function renderOg(lang: Lang) {
  const t = getCopy(lang);
  const fr = lang === "fr";
  const fonts = await loadDisplayFont();
  const display = fonts.length ? "Bebas Neue" : "sans-serif";
  const top = fr
    ? `Bodybuilder · Coach FunFit · ${t.location.replace(" · ", ", ")}`
    : `Bodybuilder · FunFit coach · ${t.location.replace(" · ", ", ")}`;
  const middle = plan.ready
    ? fr
      ? `${t.plan.name} disponible · Code ${code.value} pour YoungLA et FunFit`
      : `${t.plan.name}, out now · Code ${code.value} for YoungLA & FunFit`
    : fr
      ? `Programme d'entraînement bientôt · Code ${code.value} pour YoungLA et FunFit`
      : `Workout plan coming soon · Code ${code.value} for YoungLA & FunFit`;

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
          color: "#09090f",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#b9470f", fontWeight: 700 }}>
          {top}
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
            GELDI ZHARA
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#5c5c5c" }}>{middle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "#5c5c5c" }}>
          <span>{`${site.handle} · funfit.ai/geldi${fr ? "/fr" : ""}`}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 14, color: "#09090f", fontWeight: 700 }}>
            <span style={{ width: 14, height: 14, borderRadius: 999, background: "#e8601c" }} />
            <span>{`CODE ${code.value} · ${t.off(partners.youngla.percent).toUpperCase()} YOUNGLA`}</span>
          </span>
        </div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
