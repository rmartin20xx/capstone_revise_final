const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const staging = fs.mkdtempSync(path.join(os.tmpdir(), "haven-demo-"));
const output = path.join(root, "demo-dist");

try {
  fs.mkdirSync(path.join(staging, "public"));
  fs.mkdirSync(path.join(staging, "src"));
  fs.copyFileSync(path.join(root, "package.json"), path.join(staging, "package.json"));
  fs.symlinkSync(path.join(root, "node_modules"), path.join(staging, "node_modules"), "junction");
  for (const entry of ["index.jsx", "HotelDemo.jsx", "hotel-demo.css"]) {
    fs.copyFileSync(path.join(root, "src", "demo", entry), path.join(staging, "src", entry));
  }
  fs.copyFileSync(path.join(root, "src", "demo", "index.html"), path.join(staging, "public", "index.html"));
  fs.copyFileSync(path.join(root, "public", "carpethotels-website-favicon.png"), path.join(staging, "public", "carpethotels-website-favicon.png"));
  fs.cpSync(path.join(root, "public", "demo"), path.join(staging, "public", "demo"), { recursive: true });

  const result = spawnSync(process.execPath, [require.resolve("react-scripts/scripts/build")], {
    cwd: staging,
    env: {
      ...process.env,
      BUILD_PATH: "build",
      PUBLIC_URL: ".",
      GENERATE_SOURCEMAP: "false",
    },
    stdio: "inherit",
  });
  if (result.error || result.status !== 0) {
    throw result.error || new Error("Hotel demo build failed.");
  }

  fs.rmSync(output, { recursive: true, force: true });
  fs.cpSync(path.join(staging, "build"), output, { recursive: true });
  console.log(`Publish ${output}`);
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
}
