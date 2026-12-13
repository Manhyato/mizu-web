import { useState, useRef, type PointerEvent } from "react";
import { Button, Slider, ColorPicker, Tabs, Modal, Input } from "mizu-draw-ui";
import { Undo2, Trash2, Download } from "lucide-react";
const colors = [
  "#1e2538",
  "#234edb",
  "#ff5630",
  "#ffbe38",
  "#25886a",
  "#ab6bde",
];
type Point = { x: number; y: number };
type Stroke = { brush: string; color: string; width: number; points: Point[] };

// Store paths instead of full canvas snapshots so undo stays lightweight.
function paint(ctx: CanvasRenderingContext2D, s: Stroke) {
  ctx.beginPath();
  const [first, ...rest] = s.points;
  ctx.moveTo(first.x, first.y);
  if (!rest.length) ctx.lineTo(first.x + 0.01, first.y);
  for (const p of rest) ctx.lineTo(p.x, p.y);
  ctx.globalAlpha = s.brush === "Маркер" ? 0.38 : 1;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.lineWidth = s.width;
  ctx.strokeStyle = s.brush === "Ластик" ? "#ffffff" : s.color;
  ctx.stroke();
  ctx.globalAlpha = 1;
}
export function Studio() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const history = useRef<Stroke[][]>([]);
  const drawing = useRef<number | null>(null);
  const [count, setCount] = useState(0);
  const [brush, setBrush] = useState("Тушь");
  const [color, setColor] = useState(colors[1]);
  const [width, setWidth] = useState(14);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Мой эскиз");
  function redraw() {
    const c = canvas.current!,
      ctx = c.getContext("2d")!;
    ctx.clearRect(0, 0, c.width, c.height);
    history.current.at(-1)?.forEach((s) => paint(ctx, s));
    setCount(history.current.length);
  }
  function point(e: PointerEvent<HTMLCanvasElement>) {
    const c = e.currentTarget,
      r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) * c.width) / r.width,
      y: ((e.clientY - r.top) * c.height) / r.height,
    };
  }
  function start(e: PointerEvent<HTMLCanvasElement>) {
    if (drawing.current !== null || e.button !== 0) return;
    drawing.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    const actions = history.current;
    actions.push([
      ...(actions.at(-1) ?? []),
      { brush, color, width, points: [point(e)] },
    ]);
    if (actions.length > 100) actions.shift();
    redraw();
  }
  function move(e: PointerEvent<HTMLCanvasElement>) {
    if (drawing.current !== e.pointerId) return;
    history.current.at(-1)?.at(-1)?.points.push(point(e));
    redraw();
  }
  function save() {
    const source = canvas.current!,
      copy = document.createElement("canvas");
    copy.width = source.width;
    copy.height = source.height;
    const ctx = copy.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, copy.width, copy.height);
    ctx.drawImage(source, 0, 0);
    const link = document.createElement("a");
    link.href = copy.toDataURL();
    link.download =
      name
        .trim()
        .replace(/[<>:"/\\|?*]/g, "-")
        .replace(/\.png$/i, "") + ".png";
    link.click();
    setOpen(false);
  }
  return (
    <section id="studio">
      <h2>Попробуй на холсте</h2>
      <div className="board">
        <div className="tools">
          <Tabs
            label="Инструмент"
            options={["Тушь", "Маркер", "Ластик"]}
            value={brush}
            onChange={setBrush}
          />
          <ColorPicker
            colors={colors}
            value={color}
            onChange={(v) => {
              setColor(v);
              if (brush === "Ластик") setBrush("Тушь");
            }}
          />
          <Slider
            label="Размер"
            value={width}
            onChange={setWidth}
            unit=" px"
            max={90}
          />
        </div>
        <div className="sheet">
          <canvas
            aria-label="Холст для рисования пальцем, стилусом или мышью"
            width={1600}
            height={800}
            ref={canvas}
            onPointerDown={start}
            onPointerMove={move}
            onLostPointerCapture={(e) => {
              if (e.pointerId === drawing.current) drawing.current = null;
            }}
          />
          {!history.current.at(-1)?.length && (
            <span>Сделай первый штрих здесь</span>
          )}
        </div>
        <div className="tools">
          <Button
            size="sm"
            variant="ghost"
            aria-label="Отменить"
            title="Отменить"
            disabled={!count}
            onClick={() => {
              history.current.pop();
              redraw();
            }}
          >
            <Undo2 />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            aria-label="Очистить"
            title="Очистить"
            disabled={!history.current.at(-1)?.length}
            onClick={() => {
              history.current.push([]);
              redraw();
            }}
          >
            <Trash2 />
          </Button>
          <Button
            size="sm"
            disabled={!history.current.at(-1)?.length}
            onClick={() => setOpen(true)}
          >
            <Download size={17} />
            Сохранить
          </Button>
        </div>
      </div>
      <Modal
        title="Сохранить рисунок"
        open={open}
        onClose={() => setOpen(false)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
        >
          <Input
            label="Имя файла"
            required
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!name.trim() ? "Укажи имя файла" : ""}
          />
          <p>PNG · 1600 × 800 пикселей</p>
          <Button disabled={!name.trim()} type="submit">
            Скачать PNG
          </Button>
        </form>
      </Modal>
    </section>
  );
}
