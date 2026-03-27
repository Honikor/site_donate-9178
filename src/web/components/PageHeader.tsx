import { Link } from "wouter";

interface Props {
  breadcrumb: string;
  current: string;
}

export default function PageHeader({ breadcrumb, current }: Props) {
  return (
    <div>
      {/* Breadcrumb */}
      <div style={{
        marginLeft: "18.8%", color: "#afafc7", textAlign: "left",
        fontSize: 17, fontWeight: 700, marginTop: 60,
        display: "flex", alignItems: "center", gap: 6,
      }}>
        <Link href="/">
          <a style={{
            color: "#afafc7", textDecoration: "none",
            borderBottom: "1.7px solid #bfbfd5",
          }}>
            Главная
          </a>
        </Link>
        <span>/</span>
        <Link href={current}>
          <a style={{ color: "#000", fontWeight: 800, textDecoration: "none" }}>
            {breadcrumb}
          </a>
        </Link>
      </div>

      {/* Page title */}
      <div style={{
        marginLeft: "18.8%", color: "#000", textAlign: "left",
        fontSize: 34, fontWeight: 900, marginTop: 24, display: "inline-block",
      }}>
        <div>{breadcrumb}</div>
        {/* Green underline decoration */}
        <div style={{
          width: "55%", height: 6, marginTop: 14,
          background: "linear-gradient(to right, #00b31f, #7eda52)",
        }} />
      </div>
    </div>
  );
}
