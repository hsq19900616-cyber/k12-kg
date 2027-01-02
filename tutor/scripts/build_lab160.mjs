#!/usr/bin/env bun
// 把空间版 160 个实验台打包内嵌进正式版单文件（底部导航「实验台」页）。
//
//   bun scripts/build_lab160.mjs [正式版html路径]
//
// 原理：入口 scripts/lab160/entry.tsx 只读引用空间版
// ts-spaces/upan-aisi-jiao/client/src/labs.tsx 的 LabView，React 一并打包；
// lab-deep.tsx 依赖的 @tanstack/react-query 与 ./api（空间版服务器）
// 重定向到 scripts/lab160/stubs.ts，进度存 localStorage；
// Tailwind 只取 theme+utilities（无 preflight，不冲正式版其它页面），
// 作用域补齐见 scripts/lab160/lab.css。
// 不改空间版源文件，不构建/发布空间版。产物以 LAB160 标记段内嵌进
// 正式版，重跑本脚本即更新该段；之后再跑 sync_experience.py 同步桌面。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwind from "../../ts-spaces/upan-aisi-jiao/node_modules/bun-plugin-tailwind/index.js";

const SCRIPTS = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(SCRIPTS);
const SPACE = path.join(ROOT, "..", "ts-spaces", "upan-aisi-jiao");
const NM = path.join(SPACE, "node_modules");
const HTML_PATH =
  process.argv[2] || path.join(ROOT, "..", "your_files", "AI私教_正式版.html");

const aliasPlugin = {
  name: "lab160-alias",
  setup(build) {
    const map = {
      react: path.join(NM, "react/index.js"),
      "react/jsx-runtime": path.join(NM, "react/jsx-runtime.js"),
      "react-dom": path.join(NM, "react-dom/index.js"),
      "react-dom/client": path.join(NM, "react-dom/client.js"),
      scheduler: path.join(NM, "scheduler/index.js"),
      "@tanstack/react-query": path.join(SCRIPTS, "lab160/stubs.ts"),
    };
    build.onResolve({ filter: /^(react|react-dom|scheduler|@tanstack\/react-query)(\/.*)?$/ }, (args) =>
      map[args.path] ? { path: map[args.path] } : undefined,
    );
    // lab-deep.tsx 的 ./api 是空间版服务器 RPC，换成本地桩
    build.onResolve({ filter: /^\.\/api$/ }, (args) =>
      args.importer.includes("upan-aisi-jiao")
        ? { path: path.join(SCRIPTS, "lab160/stubs.ts") }
        : undefined,
    );
  },
};

const result = await Bun.build({
  entrypoints: [path.join(SCRIPTS, "lab160/entry.tsx")],
  outdir: path.join(SCRIPTS, "lab160/dist"),
  target: "browser",
  format: "iife",
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [aliasPlugin, tailwind],
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

let js = "";
let css = "";
for (const out of result.outputs) {
  const text = await out.text();
  if (out.path.endsWith(".css")) css += text;
  else if (out.path.endsWith(".js")) js += text;
}
if (!js || !css) {
  console.error("打包产物缺 JS 或 CSS", result.outputs.map((o) => o.path));
  process.exit(1);
}
for (const marker of ["互动实验台", "单摆：周期由什么决定", "配套练习", "数据记录表"]) {
  if (!js.includes(marker)) {
    console.error("打包产物缺少标记:", marker);
    process.exit(1);
  }
}
js = js.replaceAll("</script", "<\\/script");
css = css.replaceAll("</style", "<\\/style");

const section = `<!-- LAB160:START 空间版160个实验台（物理50/化学40/数学30/生物20/地理20），由 scripts/build_lab160.mjs 打包内嵌，勿手改本段；改实验改空间版源文件后重跑脚本 -->
<style>
${css}
</style>
<main class="page" id="labPage"><div id="labRoot"></div></main>
<script>
${js}
</script>
<script>
(function(){
 var prev=window.showPage;
 window.showPage=function(name){
   if(name==='lab'){
     document.querySelectorAll('.page').forEach(function(x){x.classList.toggle('active',x.id==='labPage')});
     document.querySelectorAll('[data-nav]').forEach(function(b){b.classList.toggle('on',b.dataset.nav==='lab')});
     if(window.__mountLab160)window.__mountLab160();
     window.scrollTo({top:0,behavior:'instant'});return;
   }
   var lp=document.getElementById('labPage');if(lp)lp.classList.remove('active');
   prev(name);
 };
})();
</script>
<!-- LAB160:END -->`;

let html = fs.readFileSync(HTML_PATH, "utf8");
const startMark = "<!-- LAB160:START";
const endMark = "<!-- LAB160:END -->";
if (html.includes(startMark) && html.includes(endMark)) {
  const a = html.indexOf(startMark);
  const b = html.indexOf(endMark) + endMark.length;
  html = html.slice(0, a) + section + html.slice(b);
} else {
  // 首次：替换旧 25 个简版实验台整段（其注释起到 </body> 前）
  const oldStart = html.indexOf("<!-- ===== 实验台：底部导航入口");
  const bodyEnd = html.lastIndexOf("</body>");
  if (oldStart < 0 || bodyEnd < oldStart) {
    console.error("找不到旧实验台段或 LAB160 标记，放弃写入");
    process.exit(1);
  }
  html = html.slice(0, oldStart) + section + "\n" + html.slice(bodyEnd);
}
if (html.includes("labChips") || html.includes("window.__labAPI={count:EXPS")) {
  console.error("旧 25 版实验台残留，放弃写入");
  process.exit(1);
}
fs.writeFileSync(HTML_PATH, html);
console.log(
  `已内嵌 160 实验台 -> ${HTML_PATH}（JS ${js.length} 字符，CSS ${css.length} 字符，文件共 ${fs.statSync(HTML_PATH).size} 字节）`,
);
