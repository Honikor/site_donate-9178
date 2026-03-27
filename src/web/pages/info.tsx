import { useState } from "react";
import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

const serversList = [
  { id: "1", label: "Выживание #1" },
  { id: "3", label: "Grief" },
  { id: "4", label: "SkyPvP" },
];

const server1Perks = [
  { title: "[ Креатив ]", img: "/img/donate/creative.png", h: 571 },
  { title: "[ Модер ]", img: "/img/donate/moder.png", h: 548 },
  { title: "[ Админ ]", img: "/img/donate/admin.png", h: 548 },
  { title: "[ Элита ]", img: "/img/donate/elite.png", h: 548 },
  { title: "[ Гл.Админ ]", img: "/img/donate/gladmin.png", h: 574 },
  { title: "[ Король ]", img: "/img/donate/king.png", h: 548 },
  { title: "[ Босс ]", img: "/img/donate/boss.png", h: 548 },
  { title: "[ Создатель ]", img: "/img/donate/sozdatel.png", h: 548 },
  { title: "[ Титан ]", img: "/img/donate/osnovatel.png", h: 593 },
  { title: "[ ОП ]", img: "/img/donate/batya.png", h: 606 },
  { title: "[ Хелпер ]", img: "/img/donate/helper.png", h: 548 },
  { title: "[ Owner ]", img: "/img/donate/vladelec.png", h: 611 },
  { title: "[ Анти-Грифер ]", img: "/img/donate/AntiG.png", h: 548 },
  { title: "[ Консоль ]", img: "/img/donate/console.png", h: 548 },
  { title: "[ Троль ]", img: "/img/donate/Troll.png", h: 548 },
  { title: "[ Эпик + Сборка сервера ]", img: "/img/donate/epic.png", h: 548 },
  { title: "[ MONSTER ]", img: "/img/donate/monster.png", h: 548 },
  { title: "[ САНТА ]", img: "/img/donate/Santa2.png", h: 548 },
  { title: "[ ЗОМБИ ]", img: "/img/donate/zombi.png", h: 548 },
];

const server3Perks = [
  { title: "[ Воин ]", img: "/img/donate/voin.png" },
  { title: "[ Рыцарь ]", img: "/img/donate/ricir.png" },
  { title: "[ Боярин ]", img: "/img/donate/barin.png" },
  { title: "[ Лорд ]", img: "/img/donate/lord.png" },
  { title: "[ Граф ]", img: "/img/donate/graf.png" },
  { title: "[ Маркиз ]", img: "/img/donate/markis.png" },
  { title: "[ Герцог ]", img: "/img/donate/gerc.png" },
  { title: "[ Принц ]", img: "/img/donate/princ.png" },
];

const server4Perks = [
  { title: "[ VIP ]", img: "/img/donate/vipmg.png" },
  { title: "[ VIP+ ]", img: "/img/donate/vip+.png" },
  { title: "[ MVP ]", img: "/img/donate/mvp.png" },
  { title: "[ MVP+ ]", img: "/img/donate/mvp+.png" },
  { title: "[ Admin ]", img: "/img/donate/adminmg.png" },
  { title: "[ Владелец ]", img: "/img/donate/vladelecmg.png" },
  { title: "[ Создатель ]", img: "/img/donate/sozdatelmg.png" },
];

const perksByServer: Record<string, { title: string; img: string; h?: number }[]> = {
  "1": server1Perks,
  "3": server3Perks,
  "4": server4Perks,
};

function PerkItem({ perk }: { perk: { title: string; img: string; h?: number } }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginBottom: 16, background: "white" }}>
      <div
        onClick={() => setOpen(!open)}
        style={{
          background: "#f5f5fb", display: "flex", alignItems: "center",
          justifyContent: "space-between", cursor: "pointer",
          padding: "18px 8%",
        }}
      >
        <span style={{ color: "#000", fontWeight: 600, fontSize: 18, textTransform: "uppercase" }}>
          {perk.title}
        </span>
        <img
          src="/img/cursor.png"
          alt=""
          style={{
            width: 13,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
          }}
        />
      </div>
      {open && (
        <div style={{ padding: 30, background: "white" }}>
          <img
            src={perk.img}
            alt={perk.title}
            style={{ maxWidth: "100%", display: "block", margin: "0 auto" }}
          />
        </div>
      )}
    </div>
  );
}

export default function InfoPage() {
  const [activeServer, setActiveServer] = useState("1");
  const perks = perksByServer[activeServer] || [];

  return (
    <Layout>
      <div style={{ maxWidth: 1349, margin: "0 auto", padding: "0 20px" }}>
        <PageHeader breadcrumb="Возможности" current="/info" />

        {/* Description */}
        <div style={{ fontWeight: 800, fontSize: 26, color: "#000", marginTop: 20, marginLeft: "8.8%" }}>
          Описание привилегий:
        </div>
        <div style={{ maxWidth: 1050, margin: "20px 8.8%", background: "#ededfa", padding: 30 }}>
          <p style={{ color: "#555", fontSize: 16, fontWeight: 500, lineHeight: 1.8 }}>
            И так, дорогой читатель, если ты это читаешь, то ты наверняка задумывался о получении привилегий.
            Эти привилегии дадут вам разнообразные команды и возможности, доступ к некоторым игровым элементам и улучшениям.
            <br /><br />
            Вы не просто тратите деньги, а помогаете проекту. Все средства идут на поддержание работоспособности сервера и дальнейшее развитие.
            <br /><br />
            После покупки донат приходит автоматически на все сервера. В случае возникновения проблем Вам потребуется номер чека.
          </p>
        </div>

        {/* Server tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 0, margin: "30px 8.8% 10px" }}>
          {serversList.map(srv => (
            <button
              key={srv.id}
              onClick={() => setActiveServer(srv.id)}
              style={{
                background: activeServer === srv.id ? "#ffb800" : "#ededfa",
                border: "none", cursor: "pointer",
                padding: "12px 24px", fontSize: 15, fontWeight: 700,
                color: "#333", transition: "background 0.2s",
              }}
            >
              {srv.label}
            </button>
          ))}
        </div>

        {/* Perks list */}
        <div style={{ maxWidth: 1050, margin: "0 8.8% 80px" }}>
          {perks.map((perk, i) => (
            <PerkItem key={i} perk={perk} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
