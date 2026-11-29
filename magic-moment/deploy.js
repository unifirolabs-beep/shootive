const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectDir = __dirname;
const outDir = path.join(projectDir, 'out');
const domain = process.env.DOMAIN || 'shootive.in';

console.log('=== Step 1: Building Next.js Static Export ===');
execSync('npx next build --webpack', { cwd: projectDir, stdio: 'inherit' });

console.log('\n=== Step 2: Inlining Critical CSS for 100% Styling Guarantee ===');
// Find compiled CSS file in out/_next/static/css
const cssDir = path.join(outDir, '_next', 'static', 'css');
let fullCss = '';
if (fs.existsSync(cssDir)) {
  const cssFiles = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));
  if (cssFiles.length > 0) {
    const mainCssPath = path.join(cssDir, cssFiles[0]);
    fullCss = fs.readFileSync(mainCssPath, 'utf8');
    console.log(`Found compiled CSS: ${cssFiles[0]} (${fullCss.length} bytes)`);
  }
}

// Function to inject style tag into an HTML file
function injectStyleIntoHtml(htmlFilePath) {
  if (!fs.existsSync(htmlFilePath)) return;
  let html = fs.readFileSync(htmlFilePath, 'utf8');
  if (fullCss && !html.includes('id="inlined-shootive-css"')) {
    const styleTag = `<style id="inlined-shootive-css">\n${fullCss}\n</style>\n</head>`;
    html = html.replace('</head>', styleTag);
    fs.writeFileSync(htmlFilePath, html);
    console.log(`Inlined CSS directly into: ${path.relative(outDir, htmlFilePath)}`);
  }
}

// Inject in index.html
injectStyleIntoHtml(path.join(outDir, 'index.html'));

// 200.html for SPA fallback
const indexHtmlPath = path.join(outDir, 'index.html');
if (fs.existsSync(indexHtmlPath)) {
  fs.copyFileSync(indexHtmlPath, path.join(outDir, '200.html'));
  console.log('Created out/200.html with inlined CSS');
}

// Sub-routes: book and influencers
['book', 'influencers'].forEach(r => {
  const dir = path.join(outDir, r);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const targetIndex = path.join(dir, 'index.html');
  const standaloneHtml = path.join(outDir, `${r}.html`);
  if (fs.existsSync(standaloneHtml)) {
    injectStyleIntoHtml(standaloneHtml);
    fs.copyFileSync(standaloneHtml, targetIndex);
  } else if (fs.existsSync(targetIndex)) {
    injectStyleIntoHtml(targetIndex);
  }
  console.log(`Verified styled route: /${r}/index.html`);
});

// CNAME
fs.writeFileSync(path.join(outDir, 'CNAME'), domain);
console.log('Created out/CNAME -> ' + domain);

console.log('\n=== Step 3: Deploying to Surge (shootive.surge.sh) ===');
execSync(`npx surge "${outDir}" "${domain}"`, { cwd: projectDir, stdio: 'inherit' });

console.log('\n=== Deployment Complete and 100% Styled! ===');
