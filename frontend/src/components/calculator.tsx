"use client";

import { animate } from "animejs";
import { evaluate } from "mathjs";
import { useEffect, useMemo, useRef, useState } from "react";

const keypad = [
  ["7", "8", "9", "/", "sqrt("],
  ["4", "5", "6", "*", "^"],
  ["1", "2", "3", "-", "sin("],
  ["0", ".", "(", ")", "cos("],
];

export function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [history, setHistory] = useState<string[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;
    animate(cardRef.current, {
      opacity: [0, 1],
      translateY: [24, 0],
      ease: "outQuad",
      duration: 500,
    });
  }, []);

  const memoryHint = useMemo(
    () => "Funciones: sin(), cos(), tan(), sqrt(), log(), ^, parentesis",
    [],
  );

  const append = (value: string) => setExpression((prev) => prev + value);

  const clear = () => {
    setExpression("");
    setResult("0");
  };

  const calculate = () => {
    try {
      const raw = evaluate(expression || "0");
      const finalResult = String(raw);
      setResult(finalResult);
      if (expression.trim()) {
        setHistory((prev) => [`${expression} = ${finalResult}`, ...prev].slice(0, 8));
      }
    } catch {
      setResult("Error de sintaxis");
    }
  };

  return (
    <section
      ref={cardRef}
      className="grid gap-4 rounded-3xl border border-cyan-400/20 bg-slate-900/80 p-4 shadow-2xl shadow-cyan-900/30 md:grid-cols-[2fr_1fr]"
    >
      <div className="space-y-3">
        <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
          <p className="mb-1 text-xs text-slate-400">{memoryHint}</p>
          <input
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            placeholder="Ej: sin(1.2) + sqrt(16) * 4^2"
            className="w-full bg-transparent text-lg text-cyan-200 outline-none"
          />
          <p className="mt-3 text-right text-2xl font-bold text-white">{result}</p>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {keypad.flat().map((k) => (
            <button
              key={k}
              onClick={() => append(k)}
              type="button"
              className="rounded-xl border border-white/10 bg-slate-800 px-2 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
            >
              {k}
            </button>
          ))}
          <button
            onClick={clear}
            type="button"
            className="col-span-2 rounded-xl bg-rose-500 px-2 py-3 text-sm font-semibold text-white transition hover:bg-rose-400"
          >
            Clear
          </button>
          <button
            onClick={() => append("tan(")}
            type="button"
            className="rounded-xl border border-white/10 bg-slate-800 px-2 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
          >
            tan(
          </button>
          <button
            onClick={() => append("log(")}
            type="button"
            className="rounded-xl border border-white/10 bg-slate-800 px-2 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
          >
            log(
          </button>
          <button
            onClick={calculate}
            type="button"
            className="rounded-xl bg-cyan-500 px-2 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            =
          </button>
        </div>
      </div>

      <aside className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
        <h3 className="mb-3 text-sm font-semibold text-cyan-300">Historial</h3>
        <div className="space-y-2 text-sm text-slate-300">
          {history.length === 0 ? (
            <p className="text-slate-500">No hay operaciones todavia.</p>
          ) : (
            history.map((item) => (
              <p key={item} className="rounded-lg bg-white/5 p-2">
                {item}
              </p>
            ))
          )}
        </div>
      </aside>
    </section>
  );
}
