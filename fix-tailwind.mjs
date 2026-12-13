// Run from your project root:  node fix-tailwind.mjs
// Repairs the Tailwind v4 setup, then tells you what it found. Safe to run more than once.
import { existsSync, readFileSync, writeFileSync, rmSync, readdirSync } from "node:fs";
import { execSync } from "node:child_process";

const noInstall = process.argv.includes("--no-install");
const log = (m) => console.log(m);
if (!existsSync("package.json")) { console.error("Run this in the folder that contains package.json."); process.exit(1); }

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
log(`next: ${deps.next ?? "MISSING"}  |  tailwindcss: ${deps.tailwindcss ?? "MISSING"}  |  @tailwindcss/postcss: ${deps["@tailwindcss/postcss"] ?? "MISSING"}`);

// 1. Remove conflicting configs
for (const f of readdirSync(".")) {
  if (/^tailwind\.config\.(js|cjs|mjs|ts)$/.test(f) || /^postcss\.config\.(js|cjs|ts)$/.test(f) || f === ".postcssrc" || f === ".postcssrc.json") {
    rmSync(f); log(`removed conflicting ${f}`);
  }
}

// 2. Correct PostCSS config
writeFileSync("postcss.config.mjs", `const config = {\n  plugins: {\n    "@tailwindcss/postcss": {},\n  },\n};\nexport default config;\n`);
log("wrote postcss.config.mjs");

// 3. globals.css must start with the Tailwind import
const css = existsSync("app/globals.css") ? readFileSync("app/globals.css", "utf8") : null;
if (css === null) log("PROBLEM: app/globals.css not found");
else if (!/^\s*@import\s+["']tailwindcss["'];?/.test(css)) { writeFileSync("app/globals.css", `@import "tailwindcss";\n\n` + css); log('added @import "tailwindcss"; to the top of app/globals.css'); }
else log('app/globals.css already imports tailwindcss');
if (css && /@tailwind\s+(base|components|utilities)/.test(css)) log("PROBLEM: globals.css still has old v3 @tailwind lines. Remove them.");

// 4. Install correct packages
if (noInstall) log("skipping install (--no-install)");
else { log("installing packages..."); execSync("npm install tailwindcss@latest @tailwindcss/postcss@latest postcss", { stdio: "inherit" }); }

// 5. Clear build cache
rmSync(".next", { recursive: true, force: true }); log("cleared .next");
log("\nDone. Now run: npm run dev  and hard refresh the browser (Ctrl+Shift+R).");
