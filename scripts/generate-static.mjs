import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

async function generate() {
  try {
    const workerUrl = new URL("../dist/server/index.js", import.meta.url);
    const { default: worker } = await import(workerUrl.href);

    const response = await worker.fetch(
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

    if (response.status !== 200) {
      throw new Error(`Failed to render: HTTP ${response.status}`);
    }

    const html = await response.text();
    const outputPath = resolve("dist/client/index.html");
    await writeFile(outputPath, html, "utf8");
    console.log("✓ Successfully exported dist/client/index.html for Netlify deployment!");
  } catch (err) {
    console.error("Export error:", err);
    process.exit(1);
  }
}

generate();
