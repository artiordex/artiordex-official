/*
파일명: kinetic-preview.mjs
경로: scripts/kinetic-preview.mjs
목적: node scripts/kinetic-preview.mjs 명령으로 독립형 SVG와 미리보기 파일을 만듦
작성자: AI전략팀
작성일: 2026-12-27
수정일: 2026-12-27
*/
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { build } from 'vite';

const version = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].find((v) => process.argv.includes('--v' + v)) ?? 12;
const duration = version >= 3 ? 20 : 15;
const name = 'Artiordex-Kinetic' + (version === 1 ? '' : '-v' + version);
const [bundle] = await build({
  configFile: false,
  publicDir: false,
  build: {
    write: false,
    lib: { entry: 'apps/src/pages/home/film/kinetic/frame.ts', formats: ['es'] },
    minify: 'esbuild',
  },
});
const code = bundle.output[0].code;
const src = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
const { scene, defs } = await import(src);
const graphic = `<svg xmlns="http://www.w3.org/2000/svg" id="kinetic" viewBox="0 0 1440 810" width="100%" height="100%" style="background:#f9fafc" role="img" aria-label="복잡함을 단순하게. 모호함을 명확하게. 생각을 실행으로. Artiordex. ${version >= 9 ? '사회의 빈틈에서 시작하고, 기술로 일상을 바꿉니다.' : version === 8 ? '생각과 실행을 잇는 기술' : version === 7 ? '기술로 연결하고, 혁신으로 성장합니다.' : ''}">${defs}<g id="shot" transform="translate(720 405)">${scene(version >= 4 ? 1 : 0, false, version)}</g>`;
const playback = `
const root=document.getElementById('kinetic'), shot=document.getElementById('shot'), slider=document.getElementById('seek'), toggle=document.getElementById('toggle');
const start=Number(new URLSearchParams(location.search).get('start'));
let tall=false,t=start>=0&&start<${duration}?start:0,last=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function show(s){
  t=Math.max(0,Math.min(${duration},s));
  shot.innerHTML=scene(t,tall,${version});
  if(slider){slider.value=t;document.getElementById('clock').textContent='0:'+String(Math.floor(t)).padStart(2,'0')+' / 0:${duration}'}
}
function resize(){
 const w=root.clientWidth||innerWidth,h=root.clientHeight||innerHeight;
 tall=w<h;const k=tall?Math.min(w/744,h/1100):Math.min(w/1400,h/760);
 root.setAttribute('viewBox','0 0 '+w+' '+h);
 shot.setAttribute('transform','translate('+w/2+' '+h/2+') scale('+k+')');
 show(t)
}
function play(value){
 playing=value;last=0;
 if(toggle){toggle.setAttribute('aria-label',playing?'일시 정지':'재생');toggle.textContent=playing?'Ⅱ':'▶'}
}
function tick(now){
 if(playing&&now-last>=1000/60-1){if(last)show((t+(now-last)/1000)%${duration});last=now}
 requestAnimationFrame(tick)
}
function seek(s){play(false);show(s)}
window.kineticSeek=seek;
root.addEventListener('click',()=>play(!playing));
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{last=0});
if(slider){
 toggle.onclick=()=>play(!playing);
 slider.oninput=()=>seek(+slider.value);
 document.getElementById('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
}
window.addEventListener('keydown',e=>{
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();play(!playing)}
 if(['ArrowLeft','ArrowRight'].includes(e.code)){e.preventDefault();seek(t+(e.code==='ArrowRight'?1:-1)/30)}
 if(e.code==='Home'){e.preventDefault();seek(0)}
});
resize();play(playing);requestAnimationFrame(tick);`;
const player = await build({
  configFile: false,
  publicDir: false,
  build: { write: false, minify: true, rollupOptions: { input: 'film', output: { format: 'iife' } } },
  plugins: [
    {
      name: 'film',
      resolveId(id) {
        if (['film', 'art'].includes(id)) return id;
      },
      load(id) {
        if (id === 'film') return "import {scene} from 'art';" + playback;
        if (id === 'art') return code;
      },
    },
  ],
});
const js = player.output[0].code;
const svg = graphic + '<script><![CDATA[' + js + ']]></script></svg>';
const html = `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Artiordex · 생각을 실행으로</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f9fafc;color:#132750;font:500 13px system-ui,sans-serif}
#kinetic{height:100dvh;display:block;cursor:pointer}
nav{display:flex;gap:14px;align-items:center;position:fixed;left:50%;bottom:max(12px,3vh);transform:translateX(-50%);padding:6px 12px;width:min(420px,90%);border-radius:40px;background:#ffffffde;box-shadow:0 3px 18px #21366712;opacity:.38;transition:opacity .25s}
nav:hover,nav:focus-within{opacity:1}
button{border:0;background:none;cursor:pointer;color:inherit;font-weight:700;font-size:16px;width:34px;height:34px;display:grid;place-items:center}input{min-width:0;flex:1;accent-color:#2463fa;cursor:pointer}output{white-space:nowrap;font-variant-numeric:tabular-nums}
:fullscreen nav:not(:hover):not(:focus-within){opacity:0}
</style><body>${graphic}</svg><nav aria-label="영상 재생"><button id="toggle" type="button">Ⅱ</button><input type="range" aria-label="재생 위치" id="seek" min="0" max="${duration}" step="0.01" value="0"><output id="clock"></output><button id="full" aria-label="전체 화면"><svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7V2H7M13 2H18V7M18 13V18H13M7 18H2V13"/></svg></button></nav><script>${js}</script></body></html>`;
const compare =
  version === 12
    ? (await readFile(new URL('./kinetic-compare.html', import.meta.url), 'utf8')).replace('BUNDLE_URL', src)
    : '';
for (const dir of ['build/previews', 'dist/previews']) {
  await mkdir(dir, { recursive: true });
  if (compare) await writeFile(dir + '/Artiordex-Compare.html', compare);
  for (const [ext, data] of Object.entries({ svg, html }))
    await writeFile(dir + '/' + name + '.' + ext, data);
}
