import { ImageResponse } from "next/og";

export const alt =
  "Gabriel Goldoni Flores — Portfólio de desenvolvimento de software";
export const size = { width: 1200, height: 627 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const stripes = [12, 26, 42, 54, 48, 42, 36, 38, 40, 42, 46, 50, 54, 58, 62];

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "72px 80px",
        background: "#271c27",
        color: "#faede7"
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 740 }}>
        <div style={{ fontSize: 27, fontWeight: 700, color: "#ffba92" }}>
          Desenvolvedor de Software
        </div>
        <div
          style={{
            fontSize: 86,
            fontWeight: 700,
            lineHeight: 1,
            marginTop: 22
          }}
        >
          Gabriel Goldoni Flores
        </div>
        <div style={{ fontSize: 27, color: "#cbb7c4", marginTop: 26 }}>
          Desenvolvimento Web · Dados · IA e Automação
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: 246,
          height: 360,
          border: "1px solid #785263",
          borderRadius: 28,
          background: "#1c151d"
        }}
      >
        {stripes.map((width, index) => (
          <div
            key={index}
            style={{
              width: width * 2,
              height: 4,
              marginBottom: 10,
              borderRadius: 2,
              background: index >= 3 && index <= 5 ? "#ffba92" : "#f2d4d9"
            }}
          />
        ))}
        <div
          style={{
            width: 160,
            height: 2,
            marginTop: 10,
            background: "#785263"
          }}
        />
      </div>
    </div>,
    size
  );
}
