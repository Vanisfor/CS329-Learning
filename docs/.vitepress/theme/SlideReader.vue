<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'

const { frontmatter: meta } = useData()
const page = ref(1)
const zoom = ref(null)
const src = computed(() => withBase('/slides/' + meta.value.number + '/' + page.value + '.webp'))
function sync() {
  const n = Number(location.hash.match(/^#p(\d+)$/)?.[1])
  page.value = n >= 1 && n <= meta.value.pages ? n : 1
}
function go(n) {
  if (!Number.isInteger(n) || n < 1 || n > meta.value.pages) return
  location.hash = 'p' + n
}
function keys(e) {
  if (e.target instanceof HTMLInputElement || e.altKey || e.metaKey || e.ctrlKey) return
  if (e.key === 'ArrowLeft') go(page.value - 1)
  if (e.key === 'ArrowRight') go(page.value + 1)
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
    <div class="toolbar">
      <div>
        <a :href="withBase('/lectures/' + meta.number + '.html')">整讲笔记 ↗</a>
        <h1>{{ meta.title }}</h1>
      </div>
      <div class="pager">
        <button :disabled="page===1" @click="go(page-1)">← 上一页</button>
        <input aria-label="跳转到页码" type="number" min="1" :max="meta.pages" :value="page"
          @keydown.enter="$event.target.blur()" @change="go($event.target.valueAsNumber); $event.target.value=page">
        <span>/ {{ meta.pages }}</span>
        <button :disabled="page===meta.pages" @click="go(page+1)">下一页 →</button>
      </div>
    </div>
    <div class="progress"><div :style="{width: page/meta.pages*100+'%'}"></div></div>
    <div class="spread">
      <figure>
        <button aria-label="放大课件" @click="zoom.showModal()"><img :src="src" :alt="meta.title+' 第 '+page+' 页'"></button>
        <figcaption>点击图片放大 · 使用 ← → 键翻页</figcaption>
      </figure>
      <aside aria-live="polite">
        <b>本页精讲　{{ page }} / {{ meta.pages }}</b>
        <div class="notes"><slot :name="'p'+page" /></div>
      </aside>
    </div>
    <dialog ref="zoom" @click="zoom.close()"><img :src="src" alt="点击返回双栏阅读"></dialog>
  </main>
</template>
<style scoped>
.reader { max-width:1560px; margin:auto; padding:32px 4vw 64px; }
.toolbar,.pager { display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap }
a,b { color:var(--vp-c-brand-1);font-size:14px;font-weight:600 }
h1 { font-size:clamp(20px,2vw,28px);line-height:1.5;font-weight:650;margin-top:4px }
.pager { font-size:14px;color:var(--vp-c-text-2) }
.pager button,input { border-radius:8px;padding:8px 12px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1) }
input { width:70px;text-align:center;border:1px solid var(--vp-c-divider) }
.pager button:last-child { background:var(--vp-c-brand-3);color:white }
.pager button:disabled { opacity:.45;cursor:default }
.progress { height:3px;background:var(--vp-c-divider);margin:20px 0 26px }
.progress div { height:100%;background:var(--vp-c-brand-1) }
.spread { display:grid;grid-template-columns:minmax(0,1.65fr) minmax(330px,1fr);gap:3vw }
figure button { display:block;width:100%;cursor:zoom-in }
figure img { width:100%;aspect-ratio:16/9;border:1px solid var(--vp-c-divider);border-radius:10px }
figcaption { color:var(--vp-c-text-2);font-size:13px;text-align:center;margin-top:10px }
aside { min-width:0 }
.notes :deep(h2) { font-weight:650;font-size:23px;line-height:1.5;margin:12px 0 }
.notes :deep(p) { font-size:17px;line-height:1.9;margin:12px 0 }
.notes :deep(p+p) { color:var(--vp-c-text-2);font-size:16px }
.notes :deep(details) { border-top:1px solid var(--vp-c-divider);padding-top:14px;margin-top:20px }
.notes :deep(summary) { cursor:pointer;font-size:14px }
.notes :deep(.copy),.notes :deep(.lang) { display:none }
.notes :deep(pre) { white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;line-height:1.6 }
dialog { margin:auto;cursor:zoom-out;max-width:98vw;background:transparent }
dialog img { width:min(98vw,170vh) }
dialog::backdrop { background:#10121be6 }
@media(max-width:840px){
 .reader{padding:16px}.spread{grid-template-columns:1fr;gap:16px}.pager{width:100%;gap:4px}
 .pager button{padding:8px}.progress{margin:14px 0}.toolbar{gap:14px}
}
</style>
