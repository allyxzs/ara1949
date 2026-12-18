// CLI: demo | plan <file.json> | grafico [path] | serve | --version [--lang en|pt|es]
import { readFileSync, writeFileSync } from "node:fs";
import { compute, demoInput } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const raw = process.argv.slice(2);
const args: string[] = [];
for (let i = 0; i < raw.length; i++) {
  if (raw[i] === "--lang") {
    if (!["en", "pt", "es"].includes(raw[i + 1])) {
      console.error("error: --lang must be en|pt|es");
      process.exit(2);
    }
    i++;
  } else args.push(raw[i]);
}
const cmd = args[0] || "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1949 1.0.0");
  else if (cmd === "demo") console.log(JSON.stringify(compute(demoInput()), null, 2));
  else if (cmd === "plan") {
    if (!args[1]) throw new Error("usage: ara1949 plan <file.json>");
    console.log(JSON.stringify(compute(JSON.parse(readFileSync(args[1], "utf-8"))), null, 2));
  } else if (cmd === "grafico") {
    const path = args[1] || "assets/grafico.svg";
    writeFileSync(path, graficoSvg());
    console.log(path);
  } else if (cmd === "serve") serve();
  else {
    console.error("usage: ara1949 demo|plan <file.json>|grafico [path]|serve|--version [--lang en|pt|es]");
    process.exit(2);
  }
} catch (err) {
  console.error("error: " + String(err instanceof Error ? err.message : err));
  process.exit(1);
}
