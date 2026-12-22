<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'

const { frontmatter: meta } = useData()
const page = ref(1)
const zoom = ref(null)
const catalog = ref(null)
const pane = ref(null)
const image = n => withBase('/slides/' + meta.value.number + '/' + n + '.webp')
const chapter = computed(() => meta.value.chapters.find(c => c.end >= page.value))
const reference = computed(() => meta.value.references
  .filter(r => r.page >= chapter.value.start && r.page <= chapter.value.end)
  .sort((a,b) => Math.abs(a.page-page.value) - Math.abs(b.page-page.value))[0])
const storageKey = computed(() => 'cs329z:page:' + meta.value.number)

function sync() {
  const hash = location.hash.match(/^#p(\d+)$/)?.[1]
  let saved
  try {
    saved = localStorage.getItem(storageKey.value)
  } catch (error) {
    console.warn('无法读取学习进度', error)
  }
  const n = Number(hash ?? saved)
  page.value = Number.isInteger(n) && n >= 1 && n <= meta.value.pages ? n : 1
  if (!hash) history.replaceState(history.state, '', '#p' + page.value)
  try {
    localStorage.setItem(storageKey.value, page.value)
  } catch (error) {
    console.warn('无法保存学习进度', error)
  }
  pane.value.scrollTop = 0
}

function go(n) {
  if (!Number.isInteger(n) || n < 1 || n > meta.value.pages) return
  location.hash = 'p' + n
}

function keys(e) {
  if (e.target.closest('input,textarea,select,[contenteditable]') || e.altKey || e.ctrlKey || e.metaKey || catalog.value.open) return
  if (e.key === 'ArrowLeft') go(page.value - 1)
  if (e.key === 'ArrowRight') go(page.value + 1)
}

function showCatalog() {
  catalog.value.showModal()
  catalog.value.querySelector('[aria-current]').focus()
}

let start
function swipe(e) {
  if (!start || e.touches.length) return
  const dx = e.changedTouches[0].clientX - start.clientX
  const dy = e.changedTouches[0].clientY - start.clientY
  if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy)) go(page.value - Math.sign(dx))
  start = null
}

onMounted(() => {
  sync()
  window.addEventListener('hashchange', sync)
  window.addEventListener('keydown', keys)
})
onUnmounted(() => {
  window.removeEventListener('hashchange', sync)
  window.removeEventListener('keydown', keys)
})
</script>

<template>
  <main class="reader">
    <header class="toolbar">
      <h1>{{ meta.title }}</h1>
      <ReadingMode :number="meta.number" slides :anchor="reference?.anchor" />
      <div class="pager">
        <button @click="showCatalog" aria-haspopup="dialog">☰ 目录</button>
        <button :disabled="page===1" @click="go(page-1)">上一页</button>
        <input aria-label="跳转到页码" type="number" min="1" :max="meta.pages" :value="page"
          @keydown.enter="$event.target.blur()" @change="go($event.target.valueAsNumber); $event.target.value=page">
        <span>/ {{ meta.pages }}</span>
        <button :disabled="page===meta.pages" @click="go(page+1)">下一页</button>
      </div>
    </header>
    <nav aria-label="章节进度">
      <button v-for="c in meta.chapters" :key="c.start" :style="{flexGrow:c.end-c.start+1}"
        :title="c.title" :aria-label="c.title+' · 第 '+c.start+' 页'"
        :aria-current="chapter===c ? 'step' : null" @click="go(c.start)">
        <span><i :style="{width:Math.min(100,Math.max(0,100*(page-c.start+1)/(c.end-c.start+1)))+'%'}"></i></span>
      </button>
    </nav>
    <div class="spread" @touchstart.passive="start=$event.touches.length===1?$event.touches[0]:null" @touchend.passive="swipe">
      <figure>
        <button aria-label="放大课件" @click="zoom.showModal()"><img :src="image(page)" :alt="meta.title+' 第 '+page+' 页'"></button>
        <figcaption>第 {{ page }} 页 · 点击放大 <span>　← → 翻页</span></figcaption>
      </figure>
      <aside ref="pane" tabindex="0" aria-label="本页精讲">
        <b>逐页精讲　{{ page }} / {{ meta.pages }}</b>
        <div class="notes" :key="page" aria-live="polite"><slot :name="'p'+page" /></div>
        <a v-if="reference" :href="withBase('/lectures/' + meta.number + '.html#' + reference.anchor)">
          查看整讲笔记 · {{ reference.title }}
        </a>
      </aside>
    </div>
    <dialog class="catalog" ref="catalog" aria-label="课件目录" @click.self="catalog.close()">
      <header>课件目录 <button @click="catalog.close()">收起</button></header>
      <button v-for="n in meta.pages" :key="n" :aria-current="n===page?'page':null"
        @click="catalog.close();go(n)">
        <img loading="lazy" :src="image(n)" alt="" width="104" height="59">
        {{ n }} · {{ meta.chapters.find(c => c.end>=n).title }}
      </button>
    </dialog>
    <dialog class="zoom" ref="zoom" aria-label="课件大图" @click="zoom.close()">
      <button aria-label="关闭大图"><img :src="image(page)" alt="点击返回双栏阅读"></button>
    </dialog>
  </main>
</template>

<style scoped>
.reader { --accent:var(--vp-c-brand-1);padding:18px 2vw;height:calc(100dvh - var(--vp-nav-height));display:grid;grid-template-rows:auto auto minmax(0,1fr);color:var(--vp-c-text-1) }
.toolbar,.pager,.catalog header { display:flex;align-items:center;gap:12px }
h1 { font-size:20px;font-weight:650;line-height:1.4 }
a,b { color:var(--accent);font-size:14px;font-weight:600 }
.pager { margin-left:auto;color:var(--vp-c-text-2);font-size:14px }
.pager button,input,.catalog header button { padding:8px 13px;border-radius:8px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1) }
.pager button:last-child { background:var(--vp-c-brand-3);color:white }
button:disabled { opacity:.45;cursor:default }
input { width:68px;text-align:center;border:1px solid var(--vp-c-divider) }
:focus-visible,.notes :deep(summary:focus-visible) { outline:2px solid var(--accent);outline-offset:1px }
nav { display:flex;gap:4px;margin:5px 0 10px }
nav button { min-width:10px;flex-basis:0;padding:10px 0 }
nav span,nav i { display:block;height:5px;border-radius:4px;background:var(--vp-c-divider) }
nav i { background:var(--accent) }
nav button:hover span,nav button[aria-current] span { background:var(--vp-c-brand-soft);outline:1px solid var(--accent) }
.spread { display:grid;grid-template-columns:minmax(0,1fr) clamp(355px,30vw,560px);gap:2vw;min-height:0;touch-action:pan-y pinch-zoom }
figure { min-height:0;display:flex;flex-direction:column;align-items:center;background:var(--vp-c-bg-soft);border-radius:12px;padding:10px }
figure button { flex:1;min-height:0;width:100%;cursor:zoom-in;position:relative }
figure img { position:absolute;inset:0;object-fit:contain;width:100%;height:100% }
figcaption { color:var(--vp-c-text-2);font-size:13px;margin-top:8px }
aside { min-width:0;overflow:auto;overscroll-behavior:contain;padding:6px 14px 20px 4px;overflow-wrap:anywhere }
.notes :deep(h2) { font-weight:650;font-size:23px;line-height:1.45;margin:10px 0 16px }
.notes :deep(.kind) { background:var(--vp-c-brand-soft);color:var(--accent);padding:4px 9px;border-radius:6px;font-size:13px }
.notes :deep(p) { font-size:16px;line-height:1.85;margin:8px 0 16px }
.notes :deep(p:has(strong)) { margin-bottom:2px }
.notes :deep(details) { border-top:1px solid var(--vp-c-divider);padding:14px 2px }
.notes :deep(.quiz) { background:var(--vp-c-bg-soft);border:none;border-radius:10px;padding:14px;margin-bottom:16px }
.notes :deep(summary) { cursor:pointer;font-size:14px;color:var(--accent) }
.notes :deep(.copy),.notes :deep(.lang) { display:none }
.notes :deep(pre) { white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;line-height:1.6 }
dialog { margin:auto;background:var(--vp-c-bg);color:inherit;border-radius:12px }
dialog::backdrop { background:#10121bc9 }
.zoom button { cursor:zoom-out;display:block }
.zoom img { width:min(96vw,164dvh) }
.catalog { width:min(430px,94vw);max-height:86dvh;overscroll-behavior:contain }
.catalog header { position:sticky;top:0;background:var(--vp-c-bg);padding:10px 16px;justify-content:space-between;font-weight:600 }
.catalog>button { display:flex;align-items:center;gap:12px;width:100%;padding:10px 16px;text-align:left;font-size:14px;scroll-margin-top:70px;outline-offset:-3px }
.catalog>button:is(:hover,[aria-current]) { background:var(--vp-c-brand-soft);color:var(--accent) }
.catalog img { flex:none }
@media(max-width:900px){
 .reader { height:auto;padding:14px;display:block }
 .toolbar { flex-wrap:wrap;justify-content:space-between;gap:10px }
 h1 { font-size:17px;flex:1 }
 .pager { width:100%;justify-content:space-between;gap:3px }
 .pager button,input { padding:8px }
 input { width:54px }
 nav { gap:3px;margin-bottom:3px }
 .spread { display:block }
 figure { padding:5px }
 figure button { flex:none;aspect-ratio:16/9 }
 figcaption span { display:none }
 aside { overflow:visible;margin-top:12px;padding:4px }
 .notes :deep(h2) { font-size:20px }
}
</style>
