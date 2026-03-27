import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

const contacts = [
  {
    title: "Группа ВКонтакте",
    desc: "Акции, конкурсы, розыгрыши, актуальные новости о проекте, всё это — в нашей группе ВКонтакте!",
    link: "https://vk.com/sandpex",
    linkText: "Подписаться",
  },
  {
    title: "Администратор ВКонтакте",
    desc: "Сотрудничество, финансовые вопросы",
    link: "https://vk.com/staslavrovsnow",
    linkText: "Перейти на стр.",
  },
];

export default function ContactPage() {
  return (
    <Layout>
      <div style={{ maxWidth: 1349, margin: "0 auto", padding: "0 20px" }}>
        <PageHeader breadcrumb="Контакты" current="/contact" />

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 24, marginTop: 20, paddingBottom: 80 }}>
          {contacts.map((c, i) => (
            <div key={i} style={{
              background: "white", maxWidth: 838, flex: "1 1 320px",
              display: "flex", alignItems: "center", padding: "24px",
              gap: 20, flexWrap: "wrap",
            }}>
              <img src="/img/contact-vk.png" alt="VK" style={{ width: 77, height: 76, objectFit: "contain", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ fontWeight: 900, fontSize: 18, color: "#000" }}>{c.title}</div>
                <div style={{ color: "#bbb", fontSize: 15, fontWeight: 600, marginTop: 10, maxWidth: 325 }}>{c.desc}</div>
              </div>
              <a
                href={c.link}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 12,
                  background: "#ffb800", color: "#000", fontWeight: 800,
                  fontSize: 13, padding: "14px 22px", textDecoration: "none",
                  textTransform: "uppercase", letterSpacing: 0.5, flexShrink: 0,
                  transition: "filter 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.filter = "brightness(1.1)")}
                onMouseLeave={e => (e.currentTarget.style.filter = "")}
              >
                <img src="/img/arrow.png" alt="" style={{ width: 17 }} />
                {c.linkText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
