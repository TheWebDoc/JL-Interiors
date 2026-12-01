import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
execFileSync("pnpm", ["--filter", "@workspace/jl-interiors", "run", "build:netlify"], { cwd: root, stdio: "inherit" });
const out = path.join(root, "generated-artifacts/netlify");
const site = path.join(out, "jl-interiors-netlify");
rmSync(site, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(path.join(root, "artifacts/jl-interiors/dist/netlify"), site, { recursive: true });
writeFileSync(path.join(out, "NETLIFY-SETUP.md"), readFileSync(path.join(root, "artifacts/jl-interiors/NETLIFY-SETUP.md")));
execFileSync("python", ["-c", `
import pathlib, zipfile
root=pathlib.Path(${JSON.stringify(out)})
with zipfile.ZipFile(root/'jl-interiors-netlify.zip','w',zipfile.ZIP_DEFLATED) as z:
    for p in sorted((root/'jl-interiors-netlify').rglob('*')):
        if p.is_file(): z.write(p,p.relative_to(root))
    z.write(root/'NETLIFY-SETUP.md','NETLIFY-SETUP.md')
`], { cwd: root, stdio: "inherit" });
console.log("Ready: generated-artifacts/netlify/jl-interiors-netlify.zip");
