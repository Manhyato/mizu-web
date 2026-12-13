import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Accordion, Button, Navigation, Card, Switch } from "mizu-draw-ui";
import {
  ArrowUpRight,
  ArrowRight,
  Moon,
  Sun,
  Brush,
  Palette,
  Images,
  ArrowUp,
} from "lucide-react";
import { Studio } from "./Studio";
import "@fontsource-variable/manrope";
import "@fontsource/caveat/700.css";
import "mizu-draw-ui/style.css";
import "./site.css";

const links = [
  { label: "Возможности", href: "#features" },
  { label: "Холст", href: "#studio" },
  { label: "Вопросы", href: "#faq" },
];
const questions = [
  {
    title: "Нужно ли устанавливать Mizu?",
    content:
      "Открой холст в браузере и начинай рисовать. Для работы не нужны ни регистрация, ни установка.",
  },
  {
    title: "Можно рисовать на телефоне?",
    content:
      "Да. Рисуй пальцем или стилусом. Для большего холста поверни телефон горизонтально.",
  },
  {
    title: "Где хранится мой рисунок?",
    content:
      "Эскиз остаётся в памяти вкладки. Перед обновлением или закрытием страницы нажми «Сохранить» и скачай PNG на своё устройство.",
  },
  {
    title: "Как вернуть удалённые штрихи?",
    content:
      "Стрелка под холстом отменяет последнее действие, в том числе очистку всего рисунка.",
  },
];
function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Mizu, наверх">
      <svg viewBox="0 0 50 42" width="46" fill="none" aria-hidden="true">
        <path
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          d="M5 31 Q12 4 18 9 T15 34 Q34 -5 32 15 T29 33 Q45 7 43 22 L41 32"
        />
      </svg>
      mizu
    </a>
  );
}
function App() {
  const [dark, setDark] = useState(false);
  function jump(id: string) {
    document.getElementById(id)?.scrollIntoView();
  }
  return (
    <div className="page" id="top" data-theme={dark ? "dark" : "light"}>
      <header>
        <Logo />
        <Navigation links={links} />
        <div className="actions">
          <Switch checked={dark} onChange={setDark} label="Тёмная тема">
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </Switch>
          <Button size="sm" onClick={() => jump("studio")}>
            Открыть холст <ArrowUpRight size={18} />
          </Button>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="intro">
            <div className="caption">
              <span /> Онлайн-скетчбук
            </div>
            <h1>
              Рисуй, как
              <br />
              <em>чувствуешь</em>
            </h1>
            <p>
              Цифровой скетчбук для быстрых набросков и&nbsp;смелых идей. Прямо
              в браузере, бесплатно и&nbsp;без регистрации.
            </p>
            <Button size="lg" onClick={() => jump("studio")}>
              Начать рисовать <ArrowRight size={21} />
            </Button>
          </div>
          <figure>
            <img
              src="./koi.png"
              width="1536"
              height="1024"
              alt="Художница со скетчбуком летит на оранжевой рыбке над синими волнами"
            />
          </figure>
        </section>
        <section id="features">
          <h2>Что умеет Mizu</h2>
          <div className="cards">
            <Card title="Две кисти и ластик" tone="blue" media={<Brush />}>
              Проводи тонкие линии тушью или накладывай полупрозрачные штрихи
              маркером.
            </Card>
            <Card title="Своя палитра" tone="rose" media={<Palette />}>
              Начни с шести готовых оттенков или выбери свой цвет, нажав на
              плюс.
            </Card>
            <Card title="Эскиз в PNG" tone="sun" media={<Images />}>
              Дай рисунку имя и сохрани его на устройстве, чтобы поделиться или
              доработать позже.
            </Card>
          </div>
        </section>
        <Studio />
        <section id="faq">
          <h2>Частые вопросы</h2>
          <Accordion items={questions} />
        </section>
      </main>
      <footer>
        <Logo />
        <span>© Mizu, 2026</span>
        <a href="#top">
          Наверх <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
