// Составление заданий: шаблоны со случайными числами и задания из банка.
const LANGS = {
  ru: { name: "русский", answer: "Ответ", explain: "Пояснение", yes: "Верно", no: "Неверно" },
  kk: { name: "казахский", answer: "Жауабы", explain: "Түсініктеме", yes: "Дұрыс", no: "Бұрыс" },
  en: { name: "английский", answer: "Answer", explain: "Explanation", yes: "True", no: "False" },
};
const TYPES = {
  test: "Тест с вариантами",
  open: "Открытый вопрос",
  problem: "Задача",
  truefalse: "Верно / неверно",
  gap: "Вставить пропуск",
  match: "Сопоставление",
};
const LANG_KEYS = Object.keys(LANGS);

const int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (list) => list[int(0, list.length - 1)];
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const round = (x) => Math.round(x * 1000) / 1000;
const frac = (n, d) => {
  const g = gcd(n, d);
  return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`;
};
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
// Число в скобках, если оно отрицательное
const par = (n) => (n < 0 ? `(−${-n})` : `${n}`);
// «+ 5» или «− 5» для записи многочлена
const plus = (n) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const coef = (n) => (n === 1 ? "" : n === -1 ? "−" : n < 0 ? `−${-n}` : `${n}`);

// Каждый шаблон получает lv (сложность 1-3), grade (класс), t (выбор языка), f (запись числа)
// и возвращает:
//   s + join - короткая запись («12 + 5» и « = »), lead - что сделать; или q - текст задачи
//   v - ответ (число или строка), u - единица, w - типичные ошибки для теста, ex - решение
const expr = (t, s, v, w, ex) => ({ s, join: " = ", lead: t("Вычислите", "Есептеңіз", "Calculate"), v, w, ex });
const equation = (t, s, v, w, ex) => ({ s, join: ", x = ", lead: t("Решите уравнение", "Теңдеуді шешіңіз", "Solve the equation"), v, w, ex });

const CALC = [
{ subject: "Математика", id: "addsub", grades: [1, 4], short: true, name: ["Сложение и вычитание", "Қосу және азайту", "Addition and subtraction"],
  make({ lv, grade, t }) {
    const max = [10, 100, 1000, 10000][Math.min(grade, 4) - 1] * (grade === 1 ? lv : 1);
    const hi = grade === 1 ? max : Math.round((max * lv) / 3);
    const sum = int(Math.max(4, Math.round(hi / 4)), hi), a = int(1, sum - 1), b = sum - a;
    return pick([true, false])
      ? expr(t, `${a} + ${b}`, sum, [sum + 1, sum - 1, sum + 10], t(`Проверка: ${sum} − ${b} = ${a}.`, `Тексеру: ${sum} − ${b} = ${a}.`, `Check: ${sum} − ${b} = ${a}.`))
      : expr(t, `${sum} − ${a}`, b, [b + 1, b - 1, b + 10], t(`Проверка: ${b} + ${a} = ${sum}.`, `Тексеру: ${b} + ${a} = ${sum}.`, `Check: ${b} + ${a} = ${sum}.`));
  } },
{ subject: "Математика", id: "muldiv", grades: [2, 5], short: true, name: ["Умножение и деление", "Көбейту және бөлу", "Multiplication and division"],
  make({ lv, grade, t }) {
    const b = int(2, grade >= 4 && lv === 3 ? 25 : 9), a = int(2, grade <= 2 ? 3 + 2 * lv : [0, 10, 30, 99][lv]), p = a * b;
    return pick([true, false])
      ? expr(t, `${a} · ${b}`, p, [p + a, p - b, p + 10], t(`Проверка: ${p} : ${b} = ${a}.`, `Тексеру: ${p} : ${b} = ${a}.`, `Check: ${p} : ${b} = ${a}.`))
      : expr(t, `${p} : ${b}`, a, [a + 1, a - 1, a + 10], t(`Проверка: ${a} · ${b} = ${p}.`, `Тексеру: ${a} · ${b} = ${p}.`, `Check: ${a} · ${b} = ${p}.`));
  } },
{ subject: "Математика", id: "order", grades: [3, 6], short: true, name: ["Порядок действий", "Амалдардың орындалу реті", "Order of operations"],
  make({ lv, t }) {
    const m = [0, 5, 9, 15][lv], b = int(2, m), c = int(2, m), a = int(2, m * 4);
    if (lv === 1 || pick([true, false])) {
      const v = a + b * c;
      return expr(t, `${a} + ${b} · ${c}`, v, [(a + b) * c, v + b, v - c], t(`Сначала умножение: ${b} · ${c} = ${b * c}, затем сложение.`, `Алдымен көбейту: ${b} · ${c} = ${b * c}, содан кейін қосу.`, `Multiply first: ${b} · ${c} = ${b * c}, then add.`));
    }
    const d = int(1, 20), v = (a + b) * c - d;
    return expr(t, `(${a} + ${b}) · ${c} − ${d}`, v, [a + b * c - d, v + d, v - c], t(`Сначала скобки: ${a + b}, затем умножение: ${(a + b) * c}, затем вычитание.`, `Алдымен жақша: ${a + b}, содан кейін көбейту: ${(a + b) * c}, соңында азайту.`, `Brackets first: ${a + b}, then multiply: ${(a + b) * c}, then subtract.`));
  } },
{ subject: "Математика", id: "shop", grades: [2, 5], name: ["Задачи на покупки", "Сатып алуға арналған есептер", "Shopping problems"],
  make({ lv, t }) {
    const p1 = int(4, 10 * lv + 5) * 10, n1 = int(2, 3 + 2 * lv);
    const g = pick([["тетрадей", "дәптер", "notebooks"], ["карандашей", "қарындаш", "pencils"], ["ручек", "қалам", "pens"]]);
    if (lv === 1) {
      const v = p1 * n1;
      return { q: t(`Одна вещь стоит ${p1} тенге. Купили ${n1} шт. Сколько тенге заплатили?`, `Бір зат ${p1} теңге тұрады. ${n1} дана сатып алды. Неше теңге төледі?`, `One item costs ${p1} tenge. They bought ${n1} of them. How many tenge did they pay?`), v, w: [p1 + n1, v + p1, v - p1], ex: `${p1} · ${n1} = ${v}` };
    }
    const cost = p1 * n1, bill = (Math.floor(cost / 1000) + 1) * 1000, v = bill - cost;
    return { q: t(`Купили ${n1} шт. (${g[0]}) по ${p1} тенге. Дали ${bill} тенге. Сколько тенге сдачи?`, `${n1} ${g[1]} ${p1} теңгеден сатып алынды. ${bill} теңге берілді. Неше теңге қайтарым алады?`, `They bought ${n1} ${g[2]} at ${p1} tenge each and paid with ${bill} tenge. How many tenge is the change?`), v, w: [cost, v + p1, v + 100], ex: `${p1} · ${n1} = ${cost}; ${bill} − ${cost} = ${v}` };
  } },
{ subject: "Математика", id: "rect", grades: [3, 6], name: ["Периметр и площадь", "Периметр мен аудан", "Perimeter and area"],
  make({ lv, t }) {
    const b = int(2, 6 * lv), a = b + int(1, 6 * lv), P = 2 * (a + b), S = a * b;
    const sides = t(`Стороны прямоугольника ${a} см и ${b} см.`, `Тіктөртбұрыштың қабырғалары ${a} см және ${b} см.`, `A rectangle has sides ${a} cm and ${b} cm.`);
    const cm = t("см", "см", "cm");
    if (lv === 3) return { q: t(`Площадь прямоугольника ${S} см², одна сторона ${a} см. Найдите периметр.`, `Тіктөртбұрыштың ауданы ${S} см², бір қабырғасы ${a} см. Периметрін табыңыз.`, `The area of a rectangle is ${S} cm² and one side is ${a} cm. Find the perimeter.`), v: P, u: cm, w: [a + b, P + 2, P - 2], ex: `${S} : ${a} = ${b}; 2 · (${a} + ${b}) = ${P}` };
    return pick([true, false])
      ? { q: `${sides} ${t("Найдите периметр.", "Периметрін табыңыз.", "Find the perimeter.")}`, v: P, u: cm, w: [a + b, S, P + 2], ex: `2 · (${a} + ${b}) = ${P}` }
      : { q: `${sides} ${t("Найдите площадь.", "Ауданын табыңыз.", "Find the area.")}`, v: S, u: `${cm}²`, w: [P, S + a, S - b], ex: `${a} · ${b} = ${S}` };
  } },
{ subject: "Математика", id: "motion", grades: [4, 7], name: ["Задачи на движение", "Қозғалысқа арналған есептер", "Motion problems"],
  make({ lv, t }) {
    const h = int(2, 3 + lv), v1 = int(6, 12) * 5, km = t("км", "км", "km"), kmh = t("км/ч", "км/сағ", "km/h");
    if (lv === 3) {
      const v2 = v1 + int(1, 6) * 5, d = (v1 + v2) * h;
      return { q: t(`Из двух городов навстречу друг другу выехали две машины со скоростями ${v1} км/ч и ${v2} км/ч. Расстояние между городами ${d} км. Через сколько часов они встретятся?`, `Екі қаладан бір-біріне қарама-қарсы екі көлік ${v1} км/сағ және ${v2} км/сағ жылдамдықпен шықты. Қалалардың арақашықтығы ${d} км. Олар неше сағаттан кейін кездеседі?`, `Two cars leave two towns towards each other at ${v1} km/h and ${v2} km/h. The towns are ${d} km apart. In how many hours will they meet?`), v: h, u: t("ч", "сағ", "h"), w: [h + 1, h - 1, h + 2], ex: `${v1} + ${v2} = ${v1 + v2}; ${d} : ${v1 + v2} = ${h}` };
    }
    const d = v1 * h;
    return lv === 1
      ? { q: t(`Машина ехала ${h} ч со скоростью ${v1} км/ч. Какое расстояние она проехала?`, `Көлік ${v1} км/сағ жылдамдықпен ${h} сағат жүрді. Ол қандай қашықтық жүрді?`, `A car travelled for ${h} h at ${v1} km/h. How far did it go?`), v: d, u: km, w: [v1 + h, d + v1, d - v1], ex: `${v1} · ${h} = ${d}` }
      : { q: t(`Машина проехала ${d} км за ${h} ч. С какой скоростью она ехала?`, `Көлік ${d} км жолды ${h} сағатта жүрді. Оның жылдамдығы қандай?`, `A car travelled ${d} km in ${h} h. What was its speed?`), v: v1, u: kmh, w: [v1 + 5, v1 - 5, v1 + 10], ex: `${d} : ${h} = ${v1}` };
  } },
{ subject: "Математика", id: "fractions", grades: [5, 7], short: true, name: ["Обыкновенные дроби", "Жай бөлшектер", "Fractions"],
  make({ lv, t }) {
    const b = int(3, 5 + 2 * lv), a = int(1, b - 1), d = lv === 1 ? b : int(2, 4 + 2 * lv), c = int(1, d - 1);
    const mul = lv === 3 && pick([true, false]);
    const n = mul ? a * c : a * d + c * b, m = b * d;
    const done = `${n}/${m}` === frac(n, m) ? "" : ` = ${frac(n, m)}`;
    const w = mul ? [frac(a * d, b * c), frac(a * c, b + d), frac(a + c, m)] : [frac(a + c, b + d), frac(n + 1, m), frac(a * c, m)];
    const ex = mul ? `(${a} · ${c})/(${b} · ${d}) = ${frac(n, m)}`
      : b === d ? `(${a} + ${c})/${b} = ${frac(n, m)}`
      : t(`Общий знаменатель ${m}: ${a * d}/${m} + ${c * b}/${m} = ${n}/${m}${done}.`, `Ортақ бөлім ${m}: ${a * d}/${m} + ${c * b}/${m} = ${n}/${m}${done}.`, `Common denominator ${m}: ${a * d}/${m} + ${c * b}/${m} = ${n}/${m}${done}.`);
    return { ...expr(t, `${a}/${b} ${mul ? "·" : "+"} ${c}/${d}`, frac(n, m), w, ex), more: (k) => frac(n + k, m) };
  } },
{ subject: "Математика", id: "decimals", grades: [5, 7], short: true, name: ["Десятичные дроби", "Ондық бөлшектер", "Decimals"],
  make({ lv, t, f }) {
    if (lv === 3) {
      const x = int(11, 99), y = int(2, 9), v = round((x * y) / 100);
      return expr(t, `${f(x / 10)} · ${f(y / 10)}`, v, [round(v * 10), round(v + 0.1), round(v / 10)], t("Умножаем как целые числа и отделяем два знака после запятой.", "Бүтін сандардай көбейтіп, үтірден кейін екі таңба бөлеміз.", "Multiply as whole numbers, then mark off two decimal places."));
    }
    const k = lv === 1 ? 10 : 100, x = int(k, 9 * k + 9), y = int(5, x - 1);
    const add = pick([true, false]), v = round((add ? x + y : x - y) / k);
    return expr(t, `${f(x / k)} ${add ? "+" : "−"} ${f(y / k)}`, v, [round(v + 1), round(v + 1 / k), round(v + 0.1 + 1 / k)], t("Записываем запятую под запятой и считаем по разрядам.", "Үтірді үтірдің астына жазып, разряд бойынша есептейміз.", "Line up the decimal points and work place by place."));
  } },
{ subject: "Математика", id: "percent", grades: [5, 9], name: ["Проценты", "Пайыздар", "Percentages"],
  make({ lv, t }) {
    const p = lv === 1 ? pick([10, 20, 25, 50]) : int(1, 19) * 5, base = int(2, 10 * lv) * 100, part = (base * p) / 100;
    if (lv === 1) return { q: t(`Найдите ${p}% от числа ${base}.`, `${base} санының ${p}%-ын табыңыз.`, `Find ${p}% of ${base}.`), v: part, w: [base - part, part * 2, part + 10], ex: `${base} · ${p} : 100 = ${part}` };
    if (lv === 2) return { q: t(`Товар стоил ${base} тенге. Цену снизили на ${p}%. Сколько тенге он стоит теперь?`, `Тауар ${base} теңге тұрды. Бағасы ${p}%-ға төмендеді. Енді ол неше теңге тұрады?`, `An item cost ${base} tenge. The price was reduced by ${p}%. How many tenge does it cost now?`), v: base - part, w: [part, base + part, base - p], ex: `${base} · ${p} : 100 = ${part}; ${base} − ${part} = ${base - part}` };
    return { q: t(`${p}% числа равны ${part}. Найдите это число.`, `Санның ${p}%-ы ${part}-ге тең. Осы санды табыңыз.`, `${p}% of a number is ${part}. Find the number.`), v: base, w: [round((part * p) / 100), base + 100, base + part], ex: `${part} : ${p} · 100 = ${base}` };
  } },
{ subject: "Математика", id: "signed", grades: [6, 7], short: true, signed: true, name: ["Отрицательные числа", "Теріс сандар", "Negative numbers"],
  make({ lv, t }) {
    const m = 10 * lv, a = -int(1, m), b = pick([-1, 1]) * int(1, lv === 3 ? 12 : m);
    const op = pick(lv === 3 ? ["+", "−", "·"] : ["+", "−"]);
    const v = op === "+" ? a + b : op === "−" ? a - b : a * b;
    const ex = op === "·" ? t("Одинаковые знаки дают плюс, разные - минус.", "Бірдей таңбалар плюс береді, әртүрлісі минус.", "Equal signs give plus, different signs give minus.")
      : op === "−" ? t(`Вычесть число - значит прибавить противоположное: ${par(a)} + ${par(-b)}.`, `Санды азайту - қарама-қарсысын қосу: ${par(a)} + ${par(-b)}.`, `Subtracting means adding the opposite: ${par(a)} + ${par(-b)}.`)
      : t("Одинаковые знаки: складываем модули. Разные: из большего модуля вычитаем меньший и ставим знак большего.", "Таңбалары бірдей болса, модульдерін қосамыз. Әртүрлі болса, үлкен модульден кішісін азайтып, үлкенінің таңбасын қоямыз.", "Same signs: add the absolute values. Different signs: subtract the smaller one and keep the sign of the larger.");
    return expr(t, `${par(a)} ${op} ${par(b)}`, v, [-v, op === "·" ? a + b : a * b, op === "+" ? a - b : a + b], ex);
  } },
{ subject: "Математика", id: "linear", grades: [6, 8], short: true, signed: true, name: ["Линейные уравнения", "Сызықтық теңдеулер", "Linear equations"],
  make({ lv, t }) {
    const x = lv === 1 ? int(1, 10) : pick([-1, 1]) * int(1, 12), a = int(2, 4 + 2 * lv), b = pick(lv === 1 ? [1] : [-1, 1]) * int(1, 20);
    if (lv < 3) return equation(t, `${a}x ${plus(b)} = ${a * x + b < 0 ? `−${-(a * x + b)}` : a * x + b}`, x, [-x, x + 1, x - 2], `${a}x = ${a * x}`.replace("-", "−"));
    const c = int(1, a - 1), d = (a - c) * x + b;
    return equation(t, `${a}x ${plus(b)} = ${coef(c)}x ${d === 0 ? "" : plus(d)}`.trim(), x, [-x, x + 1, x - 2], `${coef(a - c)}x = ${(a - c) * x}`.replace("-", "−"));
  } },
{ subject: "Математика", id: "powers", grades: [7, 9], short: true, name: ["Степени и корни", "Дәрежелер мен түбірлер", "Powers and roots"],
  make({ lv, t }) {
    if (pick([true, false])) {
      const r = int(2, 6 + 6 * lv);
      return expr(t, `√${r * r}`, r, [r + 1, r - 1, r + 10], `${r}² = ${r * r}`);
    }
    const n = lv === 1 ? 2 : int(2, lv + 2), a = int(2, n === 2 ? 5 + 5 * lv : n === 3 ? 9 : n === 4 ? 5 : 4), v = a ** n;
    return expr(t, `${a}${SUP[n]}`, v, [a * n, v + a, v - a], `${Array(n).fill(a).join(" · ")} = ${v}`);
  } },
{ subject: "Математика", id: "quadratic", grades: [8, 10], short: true, signed: true, name: ["Квадратные уравнения", "Квадрат теңдеулер", "Quadratic equations"],
  make({ lv, t }) {
    let p = pick(lv === 1 ? [1] : [-1, 1]) * int(1, 3 + 2 * lv), q = pick(lv === 1 ? [1] : [-1, 1]) * int(1, 3 + 2 * lv);
    if (p === q || p === -q) q = p > 0 ? p + 1 : p - 1;
    const a = lv === 3 ? int(2, 3) : 1, s = p + q, B = -a * s, C = a * p * q, D = B * B - 4 * a * C;
    const show = (m, n) => [m, n].sort((i, j) => i - j).map((i) => (i < 0 ? `−${-i}` : `${i}`)).join("; ");
    return { ...equation(t, `${coef(a)}x² ${B < 0 ? "−" : "+"} ${coef(Math.abs(B))}x ${plus(C)} = 0`, show(p, q), [show(-p, -q), show(p, q + (q === -1 ? 2 : 1)), show(p, -q)], `D = ${D}, √D = ${Math.sqrt(D)}`), more: (k) => show(p + k, q + 20 + k) };
  } },
{ subject: "Математика", id: "pythagoras", grades: [8, 9], name: ["Теорема Пифагора", "Пифагор теоремасы", "Pythagorean theorem"],
  make({ lv, t }) {
    const [x, y, z] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]].slice(0, lv + 1)), k = int(1, 1 + 2 * lv);
    const [a, b, c] = [x * k, y * k, z * k], cm = t("см", "см", "cm");
    return lv === 1 || pick([true, false])
      ? { q: t(`Катеты прямоугольного треугольника ${a} см и ${b} см. Найдите гипотенузу.`, `Тікбұрышты үшбұрыштың катеттері ${a} см және ${b} см. Гипотенузасын табыңыз.`, `The legs of a right triangle are ${a} cm and ${b} cm. Find the hypotenuse.`), v: c, u: cm, w: [a + b, c + 1, c - 1], ex: `√(${a}² + ${b}²) = √${c * c} = ${c}` }
      : { q: t(`Гипотенуза прямоугольного треугольника ${c} см, один катет ${a} см. Найдите второй катет.`, `Тікбұрышты үшбұрыштың гипотенузасы ${c} см, бір катеті ${a} см. Екінші катетін табыңыз.`, `The hypotenuse of a right triangle is ${c} cm and one leg is ${a} cm. Find the other leg.`), v: b, u: cm, w: [c - a, b + 1, b + 2], ex: `√(${c}² − ${a}²) = √${b * b} = ${b}` };
  } },
{ subject: "Математика", id: "progression", grades: [9, 10], name: ["Арифметическая прогрессия", "Арифметикалық прогрессия", "Arithmetic progression"],
  make({ lv, t }) {
    const a = int(1, 10), d = int(2, 3 + 2 * lv), n = int(6, 10 + 5 * lv), an = a + d * (n - 1), S = ((a + an) * n) / 2;
    const row = `${a}; ${a + d}; ${a + 2 * d}; …`;
    return lv < 3
      ? { q: t(`Дана арифметическая прогрессия ${row} Найдите её ${n}-й член.`, `Арифметикалық прогрессия берілген: ${row} Оның ${n}-мүшесін табыңыз.`, `An arithmetic progression is given: ${row} Find term number ${n}.`), v: an, w: [an + d, an - d, a + n], ex: `${a} + ${d} · (${n} − 1) = ${an}` }
      : { q: t(`Дана арифметическая прогрессия ${row} Найдите сумму первых ${n} членов.`, `Арифметикалық прогрессия берілген: ${row} Алғашқы ${n} мүшесінің қосындысын табыңыз.`, `An arithmetic progression is given: ${row} Find the sum of the first ${n} terms.`), v: S, w: [an, S + an, S - a], ex: `(${a} + ${an}) · ${n} : 2 = ${S}` };
  } },
{ subject: "Математика", id: "logs", grades: [10, 11], short: true, name: ["Логарифмы", "Логарифмдер", "Logarithms"],
  make({ lv, t }) {
    const sub = (n) => String(n).replace(/\d/g, (c) => "₀₁₂₃₄₅₆₇₈₉"[c]);
    const b = pick([2, 3, 5, 10]), max = { 2: 7, 3: 4, 5: 3, 10: 5 }[b], n = int(1, max);
    if (lv === 1) return expr(t, `log${sub(b)} ${b ** n}`, n, [n + 1, n + 2, b], `${b}${SUP[n]} = ${b ** n}`);
    const m = int(1, max - 1), k = lv === 3 ? int(2, 4) : 1, v = n + k * m;
    return expr(t, `log${sub(b)} ${b ** n} + ${k > 1 ? `${k} · ` : ""}log${sub(b)} ${b ** m}`, v, [n * m * k, v + 1, v + 2], k > 1 ? `${n} + ${k} · ${m} = ${v}` : `${n} + ${m} = ${v}`);
  } },
{ subject: "Математика", id: "derivative", grades: [10, 11], signed: true, name: ["Производная", "Туынды", "Derivative"],
  make({ lv, t }) {
    const n = lv === 1 ? 2 : 3, a = int(1, 2 + lv), b = pick([-1, 1]) * int(1, 9), x = int(1, 1 + lv), v = a * n * x ** (n - 1) + b;
    const fn = `f(x) = ${coef(a)}x${SUP[n]} ${b < 0 ? "−" : "+"} ${coef(Math.abs(b))}x`;
    return { q: t(`${fn}. Найдите f′(${x}).`, `${fn}. f′(${x}) мәнін табыңыз.`, `${fn}. Find f′(${x}).`), v, w: [a * x ** n + b * x, v - b, v + a], ex: `f′(x) = ${a * n}x${n === 3 ? "²" : ""} ${plus(b)}` };
  } },
{ subject: "Физика", id: "density", grades: [7, 8], name: ["Масса и плотность", "Масса және тығыздық", "Mass and density"],
  make({ lv, t, f }) {
    const [ro, ru, kk, en] = pick([[7.8, "железа", "темір", "iron"], [2.7, "алюминия", "алюминий", "aluminium"], [8.9, "меди", "мыс", "copper"]]);
    const V = int(2, 10 * lv) * 10, m = round(ro * V), unit = t("г/см³", "г/см³", "g/cm³");
    if (lv === 1) return { q: t(`Объём бруска из ${ru} ${V} см³, плотность ${f(ro)} г/см³. Найдите массу.`, `Кесек (${kk}) көлемі ${V} см³, тығыздығы ${f(ro)} г/см³. Массасын табыңыз.`, `A block of ${en} has volume ${V} cm³ and density ${f(ro)} g/cm³. Find its mass.`), v: m, u: t("г", "г", "g"), w: [round(m / 10), round(m + 10), round(V + ro)], ex: `m = ρ · V = ${f(ro)} · ${V} = ${f(m)}` };
    return lv === 2
      ? { q: t(`Масса бруска ${f(m)} г, объём ${V} см³. Найдите плотность.`, `Кесектің массасы ${f(m)} г, көлемі ${V} см³. Тығыздығын табыңыз.`, `A block has mass ${f(m)} g and volume ${V} cm³. Find its density.`), v: ro, u: unit, w: [round(ro + 1), round(ro * 10), round(ro / 10)], ex: `ρ = m : V = ${f(m)} : ${V} = ${f(ro)}` }
      : { q: t(`Масса бруска из ${ru} ${f(m)} г, плотность ${f(ro)} г/см³. Найдите объём.`, `Кесек (${kk}) массасы ${f(m)} г, тығыздығы ${f(ro)} г/см³. Көлемін табыңыз.`, `A block of ${en} has mass ${f(m)} g and density ${f(ro)} g/cm³. Find its volume.`), v: V, u: t("см³", "см³", "cm³"), w: [V + 10, V * 10, V + 5], ex: `V = m : ρ = ${f(m)} : ${f(ro)} = ${V}` };
  } },
{ subject: "Физика", id: "newton", grades: [7, 10], name: ["Сила и ускорение", "Күш және үдеу", "Force and acceleration"],
  make({ lv, t }) {
    const m = int(2, 10 * lv), a = int(2, 3 + 2 * lv), F = m * a, N = t("Н", "Н", "N");
    if (lv === 1) return { q: t(`Тело массой ${m} кг движется с ускорением ${a} м/с². Найдите силу.`, `Массасы ${m} кг дене ${a} м/с² үдеумен қозғалады. Күшті табыңыз.`, `A body of mass ${m} kg moves with acceleration ${a} m/s². Find the force.`), v: F, u: N, w: [m + a, F + m, F + 10], ex: `F = m · a = ${m} · ${a} = ${F}` };
    return lv === 2
      ? { q: t(`На тело массой ${m} кг действует сила ${F} Н. Найдите ускорение.`, `Массасы ${m} кг денеге ${F} Н күш әсер етеді. Үдеуді табыңыз.`, `A force of ${F} N acts on a body of mass ${m} kg. Find the acceleration.`), v: a, u: t("м/с²", "м/с²", "m/s²"), w: [a + 1, a * 10, a + 3], ex: `a = F : m = ${F} : ${m} = ${a}` }
      : { q: t(`Тело массой ${m} кг тянут с силой ${F + 5} Н, сила трения 5 Н. Найдите ускорение.`, `Массасы ${m} кг дене ${F + 5} Н күшпен тартылады, үйкеліс күші 5 Н. Үдеуді табыңыз.`, `A body of mass ${m} kg is pulled with a force of ${F + 5} N; friction is 5 N. Find the acceleration.`), v: a, u: t("м/с²", "м/с²", "m/s²"), w: [a + 1, a + 5, a + 2], ex: `a = (${F + 5} − 5) : ${m} = ${a}` };
  } },
{ subject: "Физика", id: "ohm", grades: [8, 10], name: ["Закон Ома", "Ом заңы", "Ohm's law"],
  make({ lv, t }) {
    const I = int(1, 3 + lv), R = int(2, 10 * lv), U = I * R, A = t("А", "А", "A"), Om = t("Ом", "Ом", "Ω"), V = t("В", "В", "V");
    if (lv === 1) return { q: t(`Сила тока ${I} А, сопротивление ${R} Ом. Найдите напряжение.`, `Ток күші ${I} А, кедергі ${R} Ом. Кернеуді табыңыз.`, `The current is ${I} A and the resistance is ${R} Ω. Find the voltage.`), v: U, u: V, w: [I + R, U + R, U + 10], ex: `U = I · R = ${I} · ${R} = ${U}` };
    if (lv === 2) return { q: t(`Напряжение ${U} В, сила тока ${I} А. Найдите сопротивление.`, `Кернеу ${U} В, ток күші ${I} А. Кедергіні табыңыз.`, `The voltage is ${U} V and the current is ${I} A. Find the resistance.`), v: R, u: Om, w: [R + 1, R * 2, R + 10], ex: `R = U : I = ${U} : ${I} = ${R}` };
    const R1 = int(1, R - 1), R2 = R - R1;
    return { q: t(`Резисторы ${R1} Ом и ${R2} Ом соединены последовательно, напряжение ${U} В. Найдите силу тока.`, `${R1} Ом және ${R2} Ом резисторлар тізбектей жалғанған, кернеу ${U} В. Ток күшін табыңыз.`, `Resistors of ${R1} Ω and ${R2} Ω are connected in series to ${U} V. Find the current.`), v: I, u: A, w: [I + 1, I + 2, I * 10], ex: `R = ${R1} + ${R2} = ${R}; I = ${U} : ${R} = ${I}` };
  } },
{ subject: "Химия", id: "moles", grades: [8, 10], name: ["Количество вещества", "Зат мөлшері", "Amount of substance"],
  make({ lv, t, f }) {
    const [s, M] = pick([["H₂O", 18], ["CO₂", 44], ["O₂", 32], ["CaCO₃", 100], ["NaOH", 40], ["CH₄", 16]]), n = lv === 1 ? int(1, 5) : int(1, 10 * lv) / 2, m = M * n;
    const given = t(`M = ${M} г/моль`, `M = ${M} г/моль`, `M = ${M} g/mol`);
    return pick([true, false])
      ? { q: t(`Найдите массу ${f(n)} моль ${s} (${given}).`, `${f(n)} моль ${s} затының массасын табыңыз (${given}).`, `Find the mass of ${f(n)} mol of ${s} (${given}).`), v: m, u: t("г", "г", "g"), w: [round(M + n), m + M, m + 10], ex: `m = n · M = ${f(n)} · ${M} = ${f(m)}` }
      : { q: t(`Сколько моль в ${f(m)} г ${s} (${given})?`, `${f(m)} г ${s} затында неше моль бар (${given})?`, `How many moles are there in ${f(m)} g of ${s} (${given})?`), v: n, u: t("моль", "моль", "mol"), w: [n + 1, n * 10, n + 0.5], ex: `n = m : M = ${f(m)} : ${M} = ${f(n)}` };
  } },
{ subject: "Информатика", id: "binary", grades: [6, 9], name: ["Двоичная система счисления", "Екілік санау жүйесі", "Binary numbers"],
  make({ lv, t }) {
    const n = int([0, 2, 8, 32][lv], [0, 15, 63, 255][lv]), b = n.toString(2), powers = [...b].map((c, i) => (c === "1" ? 2 ** (b.length - 1 - i) : 0)).filter(Boolean).join(" + ");
    return pick([true, false])
      ? { q: t(`Переведите двоичное число ${b} в десятичную систему.`, `${b} екілік санын ондық жүйеге ауыстырыңыз.`, `Convert the binary number ${b} to decimal.`), v: n, w: [n + 1, n - 1, n + 2], ex: `${powers} = ${n}` }
      : { q: t(`Переведите десятичное число ${n} в двоичную систему.`, `${n} ондық санын екілік жүйеге ауыстырыңыз.`, `Convert the decimal number ${n} to binary.`), v: b, w: [n + 1, n - 1, n + 2].map((x) => x.toString(2)), ex: `${n} = ${powers}`, more: (k) => (n + 2 + k).toString(2) };
  } },
{ subject: "Английский язык", id: "irregular", grades: [4, 11], short: true, only: "en", name: ["Неправильные глаголы: Past Simple", "Past Simple", "Irregular verbs: Past Simple"],
  make() {
    const verbs = { go: "went", see: "saw", take: "took", write: "wrote", buy: "bought", come: "came", eat: "ate", give: "gave", have: "had", make: "made", drink: "drank", run: "ran", speak: "spoke", think: "thought", bring: "brought", know: "knew", find: "found", begin: "began", swim: "swam", teach: "taught", catch: "caught", break: "broke", drive: "drove", fly: "flew" };
    const verb = pick(Object.keys(verbs)), others = shuffle(Object.values(verbs).filter((x) => x !== verbs[verb]));
    return { s: verb, join: " → ", lead: "Write the Past Simple form", v: verbs[verb], w: [`${verb}${verb.endsWith("e") ? "d" : "ed"}`, others[0], others[1]], ex: "", more: (k) => others[1 + k] };
  } },
];

for (const topic of BANK) {
  topic.pairs = [];
  topic.questions = [];
  for (const line of topic.rows.trim().split("\n")) {
    const c = line.replace("?", line.startsWith("?") ? "" : "?").split("|");
    (line.startsWith("?") ? topic.questions : topic.pairs).push({ a: c.slice(0, 3), b: c.slice(3, 6) });
  }
}
const TOPICS = [...CALC, ...BANK];

function typesOf(topic) {
  if (topic.make) return ["test", "problem", "truefalse", "gap", ...(topic.short ? ["match"] : [])];
  return ["test", "open", "truefalse", "gap", "match"];
}

const matchText = (lead, pairs) => {
  const right = shuffle(pairs.map((_, i) => i));
  return {
    question: [lead, ...pairs.map((p, i) => `${i + 1}. ${p[0]}`), "", ...right.map((r, i) => `${"ABCD"[i]}. ${pairs[r][1]}`)].join("\n"),
    answer: pairs.map((_, i) => `${i + 1}-${"ABCD"[right.indexOf(i)]}`).join(", "),
  };
};

function calcTask(topic, type, { lang, level, grade }) {
  const li = LANG_KEYS.indexOf(lang), words = LANGS[lang];
  const t = (...x) => x[li];
  const f = (n) => (typeof n === "string" ? n : String(round(n)).replace("-", "−").replace(".", lang === "en" ? "." : ","));
  // Класс вне диапазона темы не должен ломать подбор чисел
  const g = Math.min(Math.max(grade, topic.grades[0]), topic.grades[1]);
  const make = () => {
    const x = topic.make({ lv: level, grade: g, t, f });
    const show = (v) => (x.u ? `${f(v)} ${x.u}` : f(v));
    return { ...x, show, a: show(x.v) };
  };
  // Ошибочные ответы для теста: сначала типичные ошибки, затем соседние числа
  const wrong = (x, n) => {
    const out = new Set();
    const add = (v) => {
      if (typeof v === "number" && v < 0 && !topic.signed) return;
      if (x.show(v) !== x.a) out.add(x.show(v));
    };
    x.w.forEach(add);
    for (let k = 1; out.size < n; k++) add(x.more ? x.more(k) : round(x.v + k * (Number.isInteger(x.v) ? 1 : 0.1)));
    return [...out].slice(0, n);
  };
  if (type === "match") {
    const items = [];
    for (let i = 0; items.length < 4 && i < 200; i++) {
      const x = make();
      if (!items.some((y) => y.a === x.a || y.s === x.s)) items.push(x);
    }
    if (items.length < 4) return null;
    return { type, options: [], explain: "", ...matchText(t("Соедините задание с ответом.", "Тапсырманы жауабымен сәйкестендіріңіз.", "Match each item with its answer."), items.map((x) => [x.s, x.a])) };
  }
  const x = make();
  const base = { type, options: [], explain: x.ex, answer: x.a };
  const full = x.q ?? `${x.lead}: ${x.s}`;
  if (type === "problem") return { ...base, question: full };
  if (type === "test") return { ...base, question: full, options: shuffle([x.a, ...wrong(x, 3)]) };
  if (type === "gap") return { ...base, question: x.q ? `${x.q}\n${words.answer}: ________` : `${x.s}${x.join}________` };
  const ok = pick([true, false]), shown = ok ? x.a : wrong(x, 1)[0];
  return {
    ...base,
    question: x.q ? `${x.q}\n${words.answer}: ${shown}` : `${x.s}${x.join}${shown}`,
    options: [words.yes, words.no],
    answer: ok ? words.yes : words.no,
    explain: [ok ? "" : `${t("Правильно", "Дұрысы", "Correct")}: ${x.a}`, x.ex].filter(Boolean).join(". "),
  };
}

function bankTask(topic, type, { lang, used }) {
  const li = LANG_KEYS.indexOf(lang), words = LANGS[lang];
  const t = (...x) => x[li];
  const pairs = topic.pairs.map((p) => [p.a[li], p.b[li]]);
  // Берём термин, который встречался реже остальных
  const least = Math.min(...pairs.map((p) => used.get(p[0]) ?? 0));
  const p = pick(pairs.filter((x) => (used.get(x[0]) ?? 0) === least));
  const mark = (x) => used.set(x[0], (used.get(x[0]) ?? 0) + 1);
  const base = { type, options: [], explain: "" };
  if (type === "match") {
    return { ...base, ...matchText(t("Соедините пары.", "Жұптарды сәйкестендіріңіз.", "Match the pairs."), shuffle(pairs).slice(0, 4)) };
  }
  if (type === "open") {
    const q = pick(topic.questions);
    return { ...base, question: q.a[li], answer: q.b[li] };
  }
  mark(p);
  const full = `${p[0]} - ${p[1]}`;
  if (type === "gap") return { ...base, question: `________ - ${p[1]}.`, answer: p[0] };
  if (type === "test") {
    const others = shuffle(pairs.filter((x) => x !== p)).slice(0, 3).map((x) => x[0]);
    return { ...base, question: t(`Что подходит к описанию: «${p[1]}»?`, `Сипаттамаға не сәйкес келеді: «${p[1]}»?`, `What matches this description: "${p[1]}"?`), options: shuffle([p[0], ...others]), answer: p[0], explain: "" };
  }
  const ok = pick([true, false]);
  const shown = ok ? p[1] : pick(pairs.filter((x) => x !== p))[1];
  return { ...base, question: `${p[0]} - ${shown}.`, options: [words.yes, words.no], answer: ok ? words.yes : words.no, explain: ok ? "" : `${t("Правильно", "Дұрысы", "Correct")}: ${full}.` };
}

// Возвращает до count разных заданий. Меньше, если в теме закончились варианты.
function createTasks({ topicId, types, count, level, lang, grade, avoid = [] }) {
  const topic = TOPICS.find((x) => x.id === topicId);
  const seen = new Set(avoid);
  const used = new Map();
  let queue = shuffle(types.filter((x) => typesOf(topic).includes(x)));
  const tasks = [];
  while (tasks.length < count && queue.length) {
    const type = queue.shift();
    const lv = level || Math.min(3, 1 + Math.floor((tasks.length * 3) / count));
    for (let i = 0; i < 60; i++) {
      const task = topic.make ? calcTask(topic, type, { lang: topic.only ?? lang, level: lv, grade }) : bankTask(topic, type, { lang, used });
      if (!task || seen.has(task.question)) continue;
      seen.add(task.question);
      tasks.push(task);
      queue.push(type); // этот тип ещё не исчерпан
      break;
    }
  }
  return tasks;
}
