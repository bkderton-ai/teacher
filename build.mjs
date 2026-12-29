// Собирает сайт в один файл index.html. Запуск: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
const read = (name) => readFileSync(new URL(`./src/${name}`, import.meta.url), "utf8");
const js = ["bank.js", "engine.js", "app.js"].map(read).join("\n");
const html = read("page.html").replace("/*STYLE*/", () => read("style.css")).replace("/*SCRIPT*/", () => `"use strict";\n{\n${js}}`);
writeFileSync(new URL("./index.html", import.meta.url), html);
