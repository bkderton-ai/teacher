const STORE = "teacher-helper-free-v1";
const LEVELS = { 1: "лёгкая", 2: "средняя", 3: "сложная", 0: "смешанная" };
const MAX_COUNT = 20;
const FIELDS = ["subject", "grade", "topic", "count", "level", "lang"];
const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text != null) e.textContent = text;
  return e;
}
function button(text, onclick) {
  const b = el("button", null, text);
  b.type = "button";
  b.onclick = () => onclick(b);
  return b;
}

let set = null; // { params, tasks }
let showAnswers = true;

$("subject").append(...[...new Set(TOPICS.map((t) => t.subject))].map((s) => new Option(s, s)));
$("grade").append(...Array.from({ length: 11 }, (_, i) => new Option(`${i + 1} класс`, i + 1)));
$("level").append(...Object.entries(LEVELS).sort((a, b) => (a[0] || 9) - (b[0] || 9)).map(([k, n]) => new Option(n, k)));
$("lang").append(...LANG_KEYS.map((k) => new Option(LANGS[k].name, k)));
for (const [key, name] of Object.entries(TYPES)) {
  const label = el("label");
  const box = el("input");
  box.type = "checkbox";
  box.value = key;
  box.checked = ["test", "open", "problem"].includes(key);
  label.append(box, name);
  $("types").append(label);
}
const boxes = [...$("types").querySelectorAll("input")];
const topicOf = (id) => TOPICS.find((t) => t.id === id);

// Темы выбранного класса идут первыми, остальные темы предмета - отдельной группой ниже
function fillTopics(wanted) {
  const grade = Number($("grade").value);
  const all = TOPICS.filter((t) => t.subject === $("subject").value);
  const fits = (t) => t.grades[0] <= grade && grade <= t.grades[1];
  const group = (name, list) => {
    const g = document.createElement("optgroup");
    g.label = name;
    g.append(...list.map((t) => new Option(`${t.name[0]} (${t.grades.join("-")} кл.)`, t.id)));
    return g;
  };
  const near = all.filter(fits), far = all.filter((t) => !fits(t));
  $("topic").replaceChildren(
    ...(near.length ? [group(`Для ${grade} класса`, near)] : []),
    ...(far.length ? [group("Другие классы", far)] : []),
  );
  if (all.some((t) => t.id === wanted)) $("topic").value = wanted;
  updateTopic();
}

function updateTopic() {
  const topic = topicOf($("topic").value);
  const allowed = typesOf(topic);
  for (const b of boxes) b.disabled = !allowed.includes(b.value);
  $("level").disabled = !topic.make || !!topic.only;
  $("lang").disabled = !!topic.only;
  $("hint").textContent = topic.only
    ? "Задания в этой теме на английском. Сложность не меняется."
    : topic.make
      ? "Числа каждый раз новые, ответы сайт считает сам."
      : "Задания из готового банка. Сложность здесь не меняется.";
}

function readForm() {
  const f = Object.fromEntries(FIELDS.map((id) => [id, $(id).value]));
  f.types = boxes.filter((b) => b.checked).map((b) => b.value);
  return f;
}
function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify({ form: readForm(), set, showAnswers }));
  } catch {
    // Браузер запретил хранение: сайт работает, но не помнит задания.
  }
}
function restore() {
  $("grade").value = 6;
  $("level").value = 2;
  try {
    const s = JSON.parse(localStorage.getItem(STORE));
    if (s) {
      for (const id of FIELDS) if (id !== "topic") $(id).value = s.form[id];
      for (const b of boxes) b.checked = s.form.types.includes(b.value);
      fillTopics(s.form.topic);
      if (topicOf(s.set?.params.topicId) && Array.isArray(s.set.tasks)) set = s.set;
      showAnswers = s.showAnswers;
      return;
    }
  } catch {
    // Повреждённая запись: начинаем с чистой формы.
  }
  fillTopics();
}

const say = (text) => ($("msg").textContent = text);
const title = () => topicOf(set.params.topicId).name[LANG_KEYS.indexOf(set.params.lang)];

function render() {
  const sheet = $("sheet");
  if (!set) return sheet.replaceChildren(el("p", "load", "Выберите предмет и тему, затем нажмите «Создать задания»."));
  const { topicId, grade, level, lang } = set.params;
  const topic = topicOf(topicId), words = LANGS[lang];

  const box = el("input");
  box.type = "checkbox";
  box.checked = showAnswers;
  box.onchange = () => {
    showAnswers = box.checked;
    list.classList.toggle("hide", !showAnswers);
    save();
  };
  const label = el("label");
  label.append(box, "Показывать ответы");
  const tools = el("div", "tools");
  tools.append(label, button("Копировать для учеников", (b) => copy(false, b)), button("Копировать с ответами", (b) => copy(true, b)));
  const top = el("div", "top");
  top.append(el("h2", null, title()), tools);
  const meta = el("p", "meta", [topic.subject, `${grade} класс`, topic.make && !topic.only && LEVELS[level]].filter(Boolean).join(" · "));

  const list = el("ol", showAnswers ? "tasks" : "tasks hide");
  list.append(...set.tasks.map((t) => {
    const li = el("li");
    li.append(el("span", "kind", TYPES[t.type]), el("p", "q", t.question));
    if (t.type === "test") {
      const options = el("ol", "opts");
      options.append(...t.options.map((o) => el("li", null, o)));
      li.append(options);
    }
    const answer = el("div", "ans");
    answer.append(el("b", null, `${words.answer}: `), t.answer);
    if (t.explain) answer.append(el("p", null, t.explain));
    const actions = el("div", "act");
    actions.append(
      button("Заменить", () => replaceTask(t)),
      button("Удалить", () => change(set.tasks.filter((x) => x !== t))),
    );
    li.append(answer, actions);
    return li;
  }));
  sheet.replaceChildren(top, meta, list);
  if (!set.tasks.length) sheet.append(el("p", "note", "Все задания удалены. Создайте новые."));
}

function change(tasks) {
  set = { ...set, tasks };
  save();
  render();
}

function replaceTask(old) {
  const avoid = set.tasks.map((t) => t.question);
  const [task] = createTasks({ ...set.params, types: [old.type], count: 1, avoid });
  say(task ? "" : "В этой теме больше нет других заданий такого типа.");
  if (task) change(set.tasks.map((t) => (t === old ? task : t)));
}

function asText(withAnswers) {
  const words = LANGS[set.params.lang];
  const lines = [title(), ""];
  set.tasks.forEach((t, i) => {
    lines.push(`${i + 1}. ${t.question}`);
    if (t.type === "test") t.options.forEach((o, j) => lines.push(`   ${"ABCD"[j]}) ${o}`));
    if (t.type === "truefalse") lines.push(`   ${t.options.join(" / ")}`);
    if (withAnswers) {
      lines.push(`   ${words.answer}: ${t.answer}`);
      if (t.explain) lines.push(`   ${words.explain}: ${t.explain}`);
    }
    lines.push("");
  });
  return lines.join("\n");
}

async function copy(withAnswers, btn) {
  const old = btn.textContent;
  try {
    await navigator.clipboard.writeText(asText(withAnswers));
    btn.textContent = "Скопировано";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = old;
      btn.disabled = false;
    }, 1500);
  } catch {
    say("Не получилось скопировать. Выделите текст и скопируйте вручную.");
  }
}

$("f").addEventListener("submit", (event) => {
  event.preventDefault();
  say("");
  const f = readForm();
  const topic = topicOf(f.topic);
  const types = f.types.filter((x) => typesOf(topic).includes(x));
  const count = Number(f.count);
  if (!types.length) return say("Выберите хотя бы один доступный тип заданий.");
  if (!Number.isInteger(count) || count < 1 || count > MAX_COUNT) {
    say(`Число заданий должно быть от 1 до ${MAX_COUNT}.`);
    return $("count").focus();
  }
  const params = { topicId: f.topic, lang: topic.only ?? f.lang, grade: Number(f.grade), level: Number(f.level) };
  set = { params, tasks: createTasks({ ...params, types, count }) };
  if (set.tasks.length < count) say(`Получилось заданий: ${set.tasks.length} из ${count}. Больше разных заданий нет, добавьте другие типы.`);
  save();
  render();
  $("sheet").scrollIntoView({ block: "nearest" });
});
$("subject").addEventListener("change", () => fillTopics($("topic").value));
$("grade").addEventListener("change", () => fillTopics($("topic").value));
$("topic").addEventListener("change", updateTopic);
$("f").addEventListener("change", save);

restore();
render();
