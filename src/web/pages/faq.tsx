import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";

const steps = [
  {
    num: "1",
    img: "/img/astep-1.png",
    title: "Введите ник и выберите услугу для покупки",
    desc: null,
  },
  {
    num: "2",
    img: "/img/astep-2.png",
    title: "Выберите удобный способ оплаты",
    desc: "QIWI, WebMoney, Яндекс.Деньги, все на твой выбор",
  },
  {
    num: "3",
    img: "/img/astep-3.png",
    title: "Введите свой номер телефона",
    desc: "Или лицевого счёта, всё зависит от выбранного способа оплаты",
  },
  {
    num: "4",
    img: "/img/astep-4.png",
    title: "Перейдите к оплате услуги",
    desc: "Не забывайте вводить пароль от сервиса оплаты (если нужно)",
  },
];

export default function FaqPage() {
  return (
    <Layout>
      <div style={{ maxWidth: 1349, margin: "0 auto", padding: "0 20px" }}>
        <PageHeader breadcrumb="Как купить?" current="/faq" />

        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 40, justifyContent: "center" }}>
          {steps.map(step => (
            <div key={step.num} style={{
              background: "white", maxWidth: 455, flex: "1 1 220px",
              position: "relative", paddingBottom: 30,
            }}>
              {/* Step number badge */}
              <div style={{
                position: "absolute", top: -38, right: -14,
                backgroundImage: "url(/img/step-step.png)",
                backgroundRepeat: "no-repeat",
                width: 123, height: 125,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#000", fontWeight: 800, fontSize: 40, paddingTop: 10,
              }}>
                {step.num}
              </div>

              <img src={step.img} alt="" style={{ width: "100%", height: 280, objectFit: "cover", objectPosition: "center top" }} />
              <div style={{ padding: "20px 24px 0" }}>
                <div style={{ fontWeight: 900, fontSize: 22, color: "#000", lineHeight: 1.3 }}>
                  {step.title}
                </div>
                {step.desc && (
                  <div style={{ color: "#bbb", fontSize: 16, fontWeight: 600, marginTop: 12 }}>
                    {step.desc}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Step 5 */}
        <div style={{
          background: "white", display: "flex", alignItems: "center",
          maxWidth: 937, margin: "40px auto", overflow: "hidden",
        }}>
          <div style={{ position: "relative", flex: "0 0 auto" }}>
            <div style={{
              backgroundImage: "url(/img/step-step-green.png)",
              backgroundRepeat: "no-repeat",
              width: 123, height: 125, position: "absolute",
              top: -30, right: -30, zIndex: 2,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#000", fontWeight: 800, fontSize: 40, paddingTop: 10,
            }}>
              5
            </div>
            <img src="/img/astep-5.png" alt="" style={{ width: 300, height: 220, objectFit: "cover" }} />
          </div>
          <div style={{ padding: "30px 40px" }}>
            <div style={{ fontWeight: 900, fontSize: 24, color: "#000" }}>
              Поздравляем! Вы успешно оплатили услугу.
            </div>
            <div style={{ color: "#bbb", fontSize: 16, fontWeight: 600, marginTop: 14 }}>
              Теперь достаточно зайти на сервер под своим ником и наслаждаться игрой с привилегией!
            </div>
          </div>
        </div>

        {/* FAQ block */}
        <div style={{ textAlign: "center", paddingBottom: 60 }}>
          <div style={{ fontWeight: 900, fontSize: 35, color: "#000" }}>Возникли проблемы?</div>
          <div style={{ color: "#b0b0ba", fontWeight: 700, fontSize: 18, marginTop: 12, maxWidth: 360, margin: "12px auto 0" }}>
            Напишите нам в тех. поддержку, мы всегда рады помочь!
          </div>
          <a
            href="/contact"
            style={{
              display: "inline-flex", alignItems: "center", gap: 12,
              background: "#ffb800", color: "#000", fontWeight: 800, fontSize: 14,
              padding: "14px 28px", marginTop: 32, textDecoration: "none",
              textTransform: "uppercase", letterSpacing: 0.5,
            }}
          >
            <img src="/img/arrow.png" alt="" style={{ width: 17 }} />
            Написать
          </a>
        </div>
      </div>
    </Layout>
  );
}
