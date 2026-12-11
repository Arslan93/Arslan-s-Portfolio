import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio document shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Arslan Ali Mansoori/i);
  assert.match(html, /AI Engineer &amp; Full-Stack Developer/i);
  assert.match(html, /arslan-ali-mansoori-resume\.pdf/i);
  assert.match(html, /og\.png/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("ships portfolio assets and removes starter preview files", async () => {
  const packageJson = await readFile(new URL("../package.json", import.meta.url), "utf8");
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");

  assert.match(packageJson, /"name": "arslan-portfolio-3d"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(page, /PortfolioExperience/);
  assert.match(layout, /generateMetadata/);

  await access(new URL("../public/arslan-ali-mansoori-resume.pdf", import.meta.url));
  await access(new URL("../public/og.png", import.meta.url));
  await access(new URL("../public/robots.txt", import.meta.url));
  await access(new URL("../public/sitemap.xml", import.meta.url));
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});

test("renders verified skills categories, projects, and SEO metadata", async () => {
  const response = await render();
  assert.equal(response.status, 200);

  const html = await response.text();

  // SEO & Schema
  assert.match(html, /https:\/\/arslanmansoori\.netlify\.app\//i);
  assert.match(html, /schema\.org/i);
  assert.match(html, /"jobTitle":"AI Engineer &amp; Full-Stack Developer"|"jobTitle":"AI Engineer & Full-Stack Developer"/i);

  // Skills categories (from the resume)
  assert.match(html, /Programming Languages/i);
  assert.match(html, /Frontend Development/i);
  assert.match(html, /Backend Development/i);
  assert.match(html, /Databases/i);
  assert.match(html, /AI \/ Machine Learning/i);
  assert.match(html, /Tools &amp; Platforms|Tools & Platforms/i);

  // Live platforms
  assert.match(html, /Lookmefy/i);
  assert.match(html, /Virtual Try-On/i);
  assert.match(html, /https:\/\/lookmefy\.in\//i);
  assert.match(html, /Skillomate/i);
  assert.match(html, /Learning Platform/i);
  assert.match(html, /https:\/\/skillomate\.in\//i);

  // Resume projects
  assert.match(html, /Bayora/);
  assert.match(html, /AI Safety Evaluation Workbench/i);
  assert.match(html, /SERA/);
  assert.match(html, /AI Desktop Assistant/i);
  assert.match(html, /DeepGuard/);
  assert.match(html, /AI-Generated Media Detection Platform/i);
  assert.match(html, /AeroInspect/);
  assert.match(html, /AI-Powered Drone Inspection Platform/i);

  // Experience
  assert.match(html, /AI Engineer &amp; DevOps Enthusiast|AI Engineer & DevOps Enthusiast/i);
  assert.match(html, /Shippoz/);
  assert.match(html, /Co-developed two live platforms/i);
  assert.match(html, /Implemented Retrieval-Augmented Generation \(RAG\) workflows/i);
  assert.match(html, /Managed application deployment and maintenance using AWS, Vercel, Netlify, and Railway/i);
  assert.match(html, /Artificial Intelligence Intern/i);
  assert.match(html, /Codec Technologies Pvt\. Ltd\./i);

  // Education
  assert.match(html, /Sushila Devi Bansal College of Engineering/i);
  assert.match(html, /Computer Science – Software Engineering/i);

  // Achievements & certifications
  assert.match(html, /IIT Indore × IBM Qiskit Fall Fest 2026/i);
  assert.match(html, /IIM Indore Hackathon/i);
  assert.match(html, /Sage University Hackathon/i);
  assert.match(html, /AI Fluency Framework &amp; Foundations|AI Fluency Framework & Foundations/i);
  assert.match(html, /JPMorgan Chase &amp; Co\.|JPMorgan Chase & Co\./i);
});

