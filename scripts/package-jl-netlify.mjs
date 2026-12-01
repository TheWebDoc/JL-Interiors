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
site=root/'jl-interiors-netlify'
archive=root/'jl-interiors-netlify-ready.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
    for p in sorted(site.rglob('*')):
        if p.is_file(): z.write(p,p.relative_to(site))
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None, 'Archive integrity check failed'
    for required in ['index.html','_redirects','_headers']:
        assert required in z.namelist(), f'Missing root file: {required}'
    assert not any(n.startswith('jl-interiors-netlify/') for n in z.namelist())
`], { cwd: root, stdio: "inherit" });
console.log("Ready: generated-artifacts/netlify/jl-interiors-netlify-ready.zip");
