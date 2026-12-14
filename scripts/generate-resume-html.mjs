import fs from "fs";
import path from "path";

const root = process.cwd();
const outDir = path.join(root, "out");
const publicDir = path.join(root, "public");
const ghDistDir = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(root, ".gh-pages-dist");

const indexHtmlPath = path.join(outDir, "index.html");
if (!fs.existsSync(indexHtmlPath)) {
  throw new Error("Missing out/index.html. Run `npm run build` first.");
}

const chunksDir = path.join(outDir, "_next", "static", "chunks");
const cssFiles = fs.existsSync(chunksDir)
  ? fs.readdirSync(chunksDir).filter((f) => f.endsWith(".css"))
  : [];

const inlinedCss = cssFiles
  .map((f) => fs.readFileSync(path.join(chunksDir, f), "utf8"))
  .join("\n");

let html = fs.readFileSync(indexHtmlPath, "utf8");

// Strip external Next.js stylesheet links, script tags, preloads, and Next flight payload scripts
html = html
  .replace(/<link[^>]*href="[^"]*\/_next\/static\/[^"]*"[^>]*\/?>/g, "")
  .replace(/<script[^>]*src="[^"]*\/_next\/static\/[^"]*"[^>]*><\/script>/g, "")
  .replace(/<script>\s*\(?self\.__next_f[\s\S]*?<\/script>/g, "")
  .replace(/<script>\s*\$RC[\s\S]*?<\/script>/g, "")
  .replace(/<script>\s*document\.currentScript[\s\S]*?<\/script>/g, "")
  .replace(/<link[^>]*rel="expect"[^>]*\/?>/g, "")
  .replace(/hidden=""\s*/g, "");

// Normalize internal asset URLs to relative paths so identical files work at / and /prasadnewweb/
html = html
  .replace(/href="[^"]*\/favicon\.ico[^"]*"/g, 'href="./favicon.ico"')
  .replace(/href="[^"]*\/favicon\.svg[^"]*"/g, 'href="./favicon.svg"')
  .replace(
    /href="[^"]*\/Prasad(?:%20| )Mhaske(?:%20| )Performance(?:%20| )Marketer(?:%20| )Resume\.pdf"/g,
    'href="./Prasad%20Mhaske%20Performance%20Marketer%20Resume.pdf"'
  )
  .replace(/href="[^"]*\/resume\.html"/g, 'href="./resume.html"');

const interactiveScript = `<script>
(function(){
  var btn = document.getElementById('mobile-menu-btn');
  var drawer = document.getElementById('mobile-menu-drawer');
  if (btn && drawer) {
    btn.addEventListener('click', function(){
      var open = drawer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var links = drawer.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function(){
        drawer.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    }
  }
  var printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function(){ window.print(); });
  }
})();
</script>`;

html = html
  .replace("</head>", `<style>${inlinedCss}</style></head>`)
  .replace("</body>", `${interactiveScript}</body>`);

// Write self-contained resume.html to both public/ and out/
fs.writeFileSync(path.join(publicDir, "resume.html"), html, "utf8");
fs.writeFileSync(path.join(outDir, "resume.html"), html, "utf8");

// Build universal domain-agnostic gh-pages artifact folder (works on github.io/prasadnewweb/ AND prasadmhaske.in/)
fs.rmSync(ghDistDir, { recursive: true, force: true });
fs.mkdirSync(ghDistDir, { recursive: true });
fs.writeFileSync(path.join(ghDistDir, ".nojekyll"), "", "utf8");
fs.writeFileSync(path.join(ghDistDir, "index.html"), html, "utf8");
fs.writeFileSync(path.join(ghDistDir, "resume.html"), html, "utf8");

for (const file of [
  "favicon.ico",
  "favicon.svg",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "llms-full.txt",
  "Prasad Mhaske Performance Marketer Resume.pdf",
  "prasad-avatar.jpg",
]) {
  const src = path.join(outDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(ghDistDir, file));
  }
}

console.log(
  `Generated self-contained resume.html (${html.length} chars, CSS bytes: ${inlinedCss.length}) -> public/resume.html, out/resume.html, and .gh-pages-dist/`
);
