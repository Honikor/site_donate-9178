import { useState, useEffect } from "react";
import Layout from "../components/Layout";

const slides = [
  {
    bg: "/img/slide-1.png",
    title: "Выиграй Apple iPhone 11 Pro 64GB",
    descr: "Купив донат, у вас появляется шанс выиграть новый телефон.",
    decoration: "/img/phone.png",
  },
  {
    bg: "/img/slide-2.png",
    title: "Хорошее оборудование",
    descr: "У нас мощная VDS, которая позволит вам играть комфортно!",
    decoration: null,
  },
  {
    bg: "/img/slide-3.png",
    title: "Выигрывай сражения!",
    descr: "Становись лидером на сервере, создавай свой клан, развивайся!",
    decoration: "/img/slide-3-dec.png",
  },
];

const servers = [
  {
    id: 0,
    name: "Выживание #1",
    donates: [
      { id: "moder", name: "[ Модер ] - 20 руб.", cost: 20 },
      { id: "vip", name: "[ VIP ] - 5 руб.", cost: 5 },
      { id: "op", name: "[ OP ] - 1 руб.", cost: 1 },
    ],
  },
  {
    id: 1,
    name: "Выживание #2",
    donates: [
      { id: "moder", name: "[ Модер ] - 20 руб.", cost: 20 },
      { id: "vip", name: "[ VIP ] - 25 руб.", cost: 25 },
      { id: "griffer", name: "[ Griffer ] - 38 руб.", cost: 38 },
    ],
  },
  {
    id: 2,
    name: "GRIEF",
    donates: [
      { id: "moder", name: "[ Модер ] - 20 руб.", cost: 20 },
      { id: "vip", name: "[ VIP ] - 25 руб.", cost: 25 },
      { id: "griffer", name: "[ Griffer ] - 38 руб.", cost: 38 },
    ],
  },
  {
    id: 3,
    name: "SkyPvP",
    donates: [
      { id: "vip", name: "[ VIP ] - 25 руб.", cost: 25 },
      { id: "mvp", name: "[ MVP ] - 50 руб.", cost: 50 },
    ],
  },
];

const lastBuys = [
  { name: "PeruNick", what: "Купил VIP", when: "Сегодня в 04:41" },
  { name: "DiamondCraft", what: "Купил Модер", when: "Сегодня в 03:22" },
  { name: "SkyWalker", what: "Купил OP", when: "Вчера в 22:15" },
  { name: "CreeperBoy", what: "Купил VIP", when: "Вчера в 19:05" },
];

function useCountdown(hours: number) {
  const [time, setTime] = useState(hours * 3600);
  useEffect(() => {
    const interval = setInterval(() => setTime(t => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(interval);
  }, []);
  const h = String(Math.floor(time / 3600)).padStart(2, "0");
  const m = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
  const s = String(time % 60).padStart(2, "0");
  return { h, m, s };
}

export default function IndexPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedServer, setSelectedServer] = useState(0);
  const [username, setUsername] = useState("");
  const [selectedDonate, setSelectedDonate] = useState(0);
  const { h, m, s } = useCountdown(10);

  const slide = slides[activeSlide];
  const server = servers[selectedServer];

  const handleBuy = () => {
    if (!username.trim()) {
      alert("Вы не ввели свой ник");
      return;
    }
    const donate = server.donates[selectedDonate];
    alert(`Покупка: ${donate.name} на сервере ${server.name} для игрока ${username}`);
  };

  return (
    <Layout>
      {/* Hero Slider */}
      <div style={{
        position: "relative", height: 440, overflow: "hidden",
        backgroundImage: `url(${slide.bg})`,
        backgroundSize: "cover", backgroundPosition: "center",
        display: "flex", alignItems: "center",
        transition: "background-image 0.4s",
      }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }} />

        {/* Knife decoration */}
        <img src="/img/knife.png" alt="" style={{
          position: "absolute", left: "5%", bottom: 0,
          height: "90%", objectFit: "contain", opacity: 0.9,
          zIndex: 1,
        }} />

        {/* Phone decoration */}
        {slide.decoration && (
          <img src={slide.decoration} alt="" style={{
            position: "absolute", right: "10%", bottom: 0,
            height: "85%", objectFit: "contain",
            zIndex: 1,
          }} />
        )}

        {/* Text */}
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1349, margin: "0 auto", padding: "0 20px", width: "100%" }}>
          <div style={{
            maxWidth: 460, marginLeft: "15%",
          }}>
            <h1 style={{
              color: "white", fontWeight: 900, fontSize: 32,
              lineHeight: 1.2, marginBottom: 16, textShadow: "0 2px 8px rgba(0,0,0,0.5)",
            }}>
              {slide.title}
            </h1>
            <p style={{
              color: "rgba(255,255,255,0.85)", fontSize: 16, fontWeight: 600,
              marginBottom: 28, textShadow: "0 1px 4px rgba(0,0,0,0.5)",
            }}>
              {slide.descr}
            </p>
            <button
              onClick={() => document.getElementById("donate")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "none", border: "none", padding: 0, cursor: "pointer",
              }}
            >
              <img src="/img/buy-donate-button.png" alt="Купить донат" style={{ height: 51 }} />
            </button>
          </div>
        </div>

        {/* Slide dots */}
        <div style={{
          position: "absolute", bottom: 20, right: 40, zIndex: 2,
          display: "flex", gap: 14,
        }}>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              style={{
                width: 30, height: 5, border: "none", cursor: "pointer",
                background: i === activeSlide ? "#ffb800" : "#2b2b2d",
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 1349, margin: "0 auto", padding: "0 20px" }}>
        <div style={{ display: "flex", gap: 24, marginTop: 40, flexWrap: "wrap", justifyContent: "center" }}>

          {/* Donate form */}
          <div id="donate" style={{
            background: "white", minWidth: 300, maxWidth: 460, flex: "1 1 300px",
            paddingBottom: 24,
          }}>
            <div style={{
              background: "#1a1a1c", color: "#ffb800", fontWeight: 800,
              fontSize: 16, padding: "16px 24px", textTransform: "uppercase",
              letterSpacing: 1,
            }}>
              Покупка донат-услуг
            </div>

            <div style={{ padding: "0 16px" }}>
              <div style={{ color: "#686666", fontSize: 13, fontWeight: 800, textTransform: "uppercase", marginTop: 16 }}>
                Выберите сервер:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                {servers.map((srv, i) => (
                  <button
                    key={i}
                    onClick={() => { setSelectedServer(i); setSelectedDonate(0); }}
                    style={{
                      background: selectedServer === i ? "#ffb800" : "#ededfa",
                      border: "none", cursor: "pointer", padding: "8px 12px",
                      fontSize: 13, fontWeight: 700, color: "#333",
                      transition: "background 0.2s",
                    }}
                  >
                    {srv.name}
                  </button>
                ))}
              </div>

              <div style={{ color: "#686666", fontSize: 13, fontWeight: 800, textTransform: "uppercase", marginTop: 16 }}>
                Введите ваш ник:
              </div>
              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Ваш ник..."
                style={{
                  marginTop: 10, width: "100%", height: 48,
                  background: "#ededfa", border: "none", outline: "none",
                  padding: "0 16px", fontSize: 15, fontWeight: 600,
                  fontFamily: "inherit", boxSizing: "border-box",
                }}
              />

              <div style={{ color: "#686666", fontSize: 13, fontWeight: 800, textTransform: "uppercase", marginTop: 16 }}>
                Выберите товар:
              </div>
              <div style={{ position: "relative", marginTop: 10 }}>
                <select
                  value={selectedDonate}
                  onChange={e => setSelectedDonate(Number(e.target.value))}
                  style={{
                    width: "100%", height: 48, background: "#ededfa",
                    border: "none", outline: "none", padding: "0 16px",
                    fontSize: 15, fontWeight: 600, fontFamily: "inherit",
                    appearance: "none", cursor: "pointer",
                  }}
                >
                  {server.donates.map((d, i) => (
                    <option key={i} value={i}>{d.name}</option>
                  ))}
                </select>
                <div style={{
                  position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)",
                  pointerEvents: "none",
                }}>
                  <img src="/img/cursor.png" alt="" style={{ width: 13 }} />
                </div>
              </div>

              <button
                onClick={handleBuy}
                style={{
                  marginTop: 20, background: "#ffb800", color: "#000",
                  fontWeight: 800, fontSize: 16, padding: "14px 30px",
                  border: "none", cursor: "pointer", textTransform: "uppercase",
                  letterSpacing: 0.5, transition: "filter 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.filter = "brightness(1.1)")}
                onMouseLeave={e => (e.currentTarget.style.filter = "")}
              >
                Купить
              </button>
            </div>
          </div>

          {/* Right blocks */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24, flex: "1 1 300px", maxWidth: 460 }}>
            {/* Timer block */}
            <div style={{ background: "white", padding: 0 }}>
              <div style={{
                background: "#ffb800", color: "#000", fontWeight: 800,
                fontSize: 14, padding: "14px 20px", maxWidth: 211,
                textTransform: "uppercase", letterSpacing: 0.3,
              }}>
                Выгодное предложение
              </div>
              <div style={{ padding: "0 20px 20px" }}>
                <div style={{ fontWeight: 900, fontSize: 20, color: "#000", marginTop: 14, textTransform: "uppercase" }}>
                  Консоль со скидкой -90%
                </div>
                <div style={{ color: "#aaa", fontSize: 14, fontWeight: 600, marginTop: 6 }}>
                  Поспеши, выгодней не будет!
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                  {[{ val: h, label: "ЧАСОВ" }, { val: m, label: "МИНУТ" }, { val: s, label: "СЕКУНД" }].map(({ val, label }) => (
                    <div key={label} style={{
                      background: "#1a1a1c", color: "white", width: 90, height: 90,
                      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    }}>
                      <div style={{ fontWeight: 900, fontSize: 28 }}>{val}</div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#888", letterSpacing: 1, marginTop: 2 }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chest block */}
            <div style={{ background: "white", display: "flex", overflow: "hidden", position: "relative" }}>
              <img src="/img/chest.png" alt="" style={{
                height: 140, objectFit: "contain", marginRight: -30,
              }} />
              <div style={{ padding: "20px 16px 20px 20px", flex: 1 }}>
                <div style={{
                  background: "#ffb800", color: "#000", fontWeight: 800,
                  fontSize: 13, padding: "10px 14px", display: "inline-block",
                  textTransform: "uppercase",
                }}>
                  Экспресс предложение
                </div>
                <div style={{ fontWeight: 900, fontSize: 17, color: "#000", marginTop: 10, textTransform: "uppercase" }}>
                  Кейс с привилегиями
                </div>
                <div style={{ color: "#888", fontSize: 12, fontWeight: 600, marginTop: 6, textTransform: "uppercase" }}>
                  Выбей любой донат с лучшим шансом!
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#000", marginTop: 8 }}>x1000</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                  <span style={{ color: "#999", textDecoration: "line-through", fontSize: 16 }}>100</span>
                  <span style={{ fontWeight: 900, fontSize: 18, color: "#000" }}>40 рублей</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Last buys */}
        <div style={{ textAlign: "center", fontWeight: 800, fontSize: 18, color: "#000", marginTop: 50, marginBottom: 20 }}>
          Последние покупки
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 20 }}>
          {lastBuys.map((buy, i) => (
            <div key={i} style={{
              background: "white", display: "flex", alignItems: "center", gap: 16,
              padding: "14px 20px", minWidth: 220,
            }}>
              <img
                src="https://minecraft-inside.ru/uploads/nick/ValeriaRR07.png"
                alt=""
                style={{ width: 38, height: 36, imageRendering: "pixelated", objectFit: "cover" }}
              />
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: "#000" }}>{buy.name}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#555" }}>{buy.what}</div>
                <div style={{ fontSize: 11, fontWeight: 500, color: "#888" }}>{buy.when}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
