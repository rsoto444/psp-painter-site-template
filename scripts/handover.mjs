#!/usr/bin/env node
// Builds the handover package for a departing client:
//   handover/<business>-site.zip  containing
//     source/  the full site files (edit and redeploy anywhere Next.js runs)
//     static/  a plain-HTML copy of every page (upload to any web host)
//     READ-ME-FIRST.txt
// Usage: npm run handover
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const ROOT = new URL("..", import.meta.url).pathname;
const { default: c } = await import(join(ROOT, "site.config.ts"));
const slug = c.businessName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const work = join(tmpdir(), `handover-${slug}-${Date.now()}`);
const pkg = join(work, "package");
const outDir = join(ROOT, "handover");
const skip = new Set(["node_modules", ".next", "out", "handover", ".git", ".vercel", ".env", ".env.local"]);
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env, ...(cmd.includes("build") ? { STATIC_EXPORT: "1" } : {}) } });

mkdirSync(pkg, { recursive: true });
mkdirSync(outDir, { recursive: true });

// 1. Full source files (no secrets: .env files are never copied).
cpSync(ROOT, join(pkg, "source"), { recursive: true, filter: (src) => !skip.has(src.slice(ROOT.length).split("/")[0]) });

// 2. Static HTML copy. The form route cannot exist on plain hosting, so it is left out.
const build = join(work, "build");
cpSync(join(pkg, "source"), build, { recursive: true });
rmSync(join(build, "app", "api"), { recursive: true, force: true });
run("npm install --no-audit --no-fund", build);
run("npm run build", build);
cpSync(join(build, "out"), join(pkg, "static"), { recursive: true });

writeFileSync(join(pkg, "READ-ME-FIRST.txt"), `${c.businessName}: your website files
${"=".repeat(60)}

This package holds everything that makes up your website.

static/   Every page as plain HTML, CSS and images. Upload the CONTENTS of
          this folder to any web host (Netlify, Cloudflare Pages, GoDaddy,
          and so on) and point your domain at that host.
          Important: the quote form needs a small server to send leads.
          Plain hosting has none, so on this copy the form shows your phone
          number instead. A developer can connect the form to any form
          service (for example Formspree or your CRM) in a few minutes.

source/   The full source code. A web developer can run it on Vercel (free
          or paid) or any host that supports Next.js, and the quote form
          will work again once LEAD_WEBHOOK_URL is set. See source/README.md.

Your domain is registered in your name, so you keep it. To move the site,
change the domain's DNS records to point at your new host.

Photos: any photos you supplied are yours. Placeholder images listed in
source/IMAGE_SOURCES.md were made for this template.
`);

const zip = join(outDir, `${slug}-site.zip`);
if (existsSync(zip)) rmSync(zip);
execSync(`zip -qr "${zip}" .`, { cwd: pkg });
rmSync(work, { recursive: true, force: true });
console.log(`\nHandover package ready: ${zip}`);
