// Проверяет ответы независимым пересчётом. Запуск: node test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = ["bank.js", "engine.js"].map((f) => readFileSync(new URL(`./src/${f}`, import.meta.url), "utf8")).join("\n");
const { TOPICS, CALC, BANK, typesOf, createTasks, LANGS } = new Function(`${src}; return { TOPICS, CALC, BANK, typesOf, createTasks, LANGS }`)();

const num = (s) => Number(s.replace(/−/g, "-").replace(",", "."));
const nums = (s) => (s.match(/\d+([.,]\d+)?/g) ?? []).map(num);
const near = (a, b) => Math.abs(a - b) < 1e-6;
const js = (s) => s.replace(/(\d),(\d)/g, "$1.$2").replace(/−/g, "-").replace(/·/g, "*").replace(/:/g, "/")
  .replace(/log([₀-₉]+) (\d+)/g, (_, b, x) => `Math.log(${x})/Math.log(${[...b].map((c) => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)).join("")})`)
  .replace(/√(\d+)/g, "Math.sqrt($1)").replace(/[²³⁴⁵]/g, (c) => `**${"²³⁴⁵".indexOf(c) + 2}`);
const value = (s) => (0, eval)(js(s));
const withX = (s, x) => value(s.replace(/x([²³])/g, "($&)").replace(/(\d)(\(?x)/g, "$1·$2").replace(/x/g, `(${x})`));

// Пересчёт ответа только по тексту задачи (на русском)
const CHECK = {
  shop: (q) => { const n = nums(q); return /сдачи/.test(q) ? n[2] - n[0] * n[1] : n[0] * n[1]; },
  rect: (q) => { const [a, b] = nums(q); return /Площадь/.test(q) ? 2 * (b + a / b) : /периметр/.test(q) ? 2 * (a + b) : a * b; },
  motion: (q) => { const [a, b, c] = nums(q); return /навстречу/.test(q) ? c / (a + b) : /^Машина ехала/.test(q) ? a * b : a / b; },
  percent: (q) => { const [a, b] = nums(q); return /Найдите \d/.test(q) ? (a * b) / 100 : /Товар/.test(q) ? a * (1 - b / 100) : (b / a) * 100; },
  pythagoras: (q) => { const [a, b] = nums(q); return /^Катеты/.test(q) ? Math.hypot(a, b) : Math.sqrt(a * a - b * b); },
  progression: (q) => { const [a, b, , n] = nums(q); let s = 0, x = 0; for (let i = 0; i < n; i++) { x = a + i * (b - a); s += x; } return /сумму/.test(q) ? s : x; },
  derivative: (q) => { const [, fn, x] = q.match(/= (.*)\. Найдите f′\((\d+)\)/); const h = 1e-4; return Math.round((withX(fn, +x + h) - withX(fn, +x - h)) / (2 * h) * 1000) / 1000; },
  density: (q) => { const [a, b] = nums(q.replace(/см³/g, "")); return /массу/.test(q) ? a * b : a / b; },
  newton: (q) => { const n = nums(q.replace(/м\/с²/g, "")); return /трения/.test(q) ? (n[1] - n[2]) / n[0] : /действует/.test(q) ? n[1] / n[0] : n[0] * n[1]; },
  ohm: (q) => { const n = nums(q); return /последовательно/.test(q) ? n[2] / (n[0] + n[1]) : /^Сила/.test(q) ? n[0] * n[1] : n[0] / n[1]; },
  moles: (q) => { const x = num(q.match(/(?:массу|в) ([\d,]+)/)[1]), M = num(q.match(/M = (\d+)/)[1]); return /массу/.test(q) ? x * M : x / M; },
};

let checked = 0;
for (const topic of CALC) {
  for (let level = 0; level <= 3; level++) for (let grade = 1; grade <= 11; grade++) for (let k = 0; k < 8; k++) {
    for (const lang of ["ru", "kk", "en"]) {
      const tasks = createTasks({ topicId: topic.id, types: typesOf(topic), count: 10, level, lang, grade });
      assert.ok(tasks.length >= 5, topic.id);
      for (const t of tasks) {
        const all = JSON.stringify(t);
        assert.ok(!/undefined|NaN|Infinity|\+ -|- -|--/.test(all), all);
        if (t.type === "test") assert.ok(new Set(t.options).size === 4 && t.options.includes(t.answer), all);
        if (topic.id === "irregular") continue;
        if (t.type === "match") {
          for (const m of t.answer.matchAll(/(\d)-([A-D])/g)) {
            const s = t.question.match(new RegExp(`^${m[1]}\\. (.*)$`, "m"))[1], a = t.question.match(new RegExp(`^${m[2]}\\. (.*)$`, "m"))[1];
            solve(topic, s, a, all);
          }
        } else if (t.type === "problem" || t.type === "test") {
          if (topic.short) solve(topic, t.question.split(": ").slice(1).join(": "), t.answer, all);
          else if (lang === "ru") solve(topic, t.question, t.answer, all);
        } else if (t.type === "gap" && topic.short) solve(topic, t.question.replace(/(, x)? = ________$/, ""), t.answer, all);
        else if (t.type === "truefalse" && topic.short) {
          const eq = topic.id === "linear" || topic.id === "quadratic", [s, a] = eq ? t.question.split(", x = ") : t.question.split(" = ");
          let ok = true;
          try { solve(topic, s, a, all); } catch { ok = false; }
          assert.equal(t.answer, ok ? LANGS[lang].yes : LANGS[lang].no, all);
        }
      }
    }
  }
}
function solve(topic, s, a, msg) {
  checked++;
  if (topic.id === "linear" || topic.id === "quadratic") {
    const [l, r] = s.split(" = "), roots = a.split("; ").map(num);
    assert.equal(new Set(roots).size, topic.id === "linear" ? 1 : 2, msg);
    for (const x of roots) assert.ok(near(withX(l, x), withX(r, x)), msg);
  } else if (topic.id === "binary") {
    const n = s.match(/число (\d+)/)[1];
    assert.equal(/^Переведите двоичное/.test(s) ? String(parseInt(n, 2)) : Number(n).toString(2), a, msg);
  } else if (topic.short) assert.ok(near(value(s), value(a)), msg);
  else assert.ok(near(CHECK[topic.id](s), num(a.split(" ")[0])), `${CHECK[topic.id](s)} ${msg}`);
}

let rows = 0;
for (const topic of BANK) {
  for (const p of [...topic.pairs, ...topic.questions]) {
    rows++;
    assert.ok(p.a.length === 3 && p.b.length === 3 && [...p.a, ...p.b].every((x) => x.trim()), `${topic.id}: ${p.a}`);
  }
  for (let i = 0; i < 3; i++) {
    assert.equal(new Set(topic.pairs.map((p) => p.a[i])).size, topic.pairs.length, topic.id);
    assert.equal(new Set(topic.pairs.map((p) => p.b[i])).size, topic.pairs.length, topic.id);
    for (const p of topic.pairs) if (p.a[i].length > 3) assert.ok(!p.b[i].toLowerCase().includes(p.a[i].toLowerCase()), `подсказка в описании: ${p.a[i]}`);
  }
  for (const lang of ["ru", "kk", "en"]) for (let k = 0; k < 20; k++) {
    const tasks = createTasks({ topicId: topic.id, types: typesOf(topic), count: 20, level: 2, lang, grade: 6 });
    assert.equal(tasks.length, 20, topic.id);
    assert.equal(new Set(tasks.map((t) => t.question)).size, 20);
    const li = ["ru", "kk", "en"].indexOf(lang), of = (a) => topic.pairs.find((p) => p.a[li] === a)?.b[li];
    for (const t of tasks) {
      if (t.type === "test") assert.ok(t.options.length === 4 && t.options.includes(t.answer) && t.question.includes(of(t.answer)));
      if (t.type === "gap") assert.ok(t.question.includes(of(t.answer)));
      if (t.type === "truefalse") {
        const p = topic.pairs.find((x) => t.question.startsWith(`${x.a[li]} - `));
        assert.equal(t.answer === LANGS[lang].yes, t.question === `${p.a[li]} - ${p.b[li]}.`);
      }
      if (t.type === "match") for (const m of t.answer.matchAll(/(\d)-([A-D])/g)) {
        const line = (x) => t.question.match(new RegExp(`^${x}\\. (.*)$`, "m"))[1];
        assert.equal(of(line(m[1])), line(m[2]));
      }
    }
  }
}
console.log(`Всё верно. Тем: ${TOPICS.length} (с расчётами ${CALC.length}, из банка ${BANK.length}), записей в банке: ${rows}, пересчитано ответов: ${checked}`);
