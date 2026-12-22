<script setup>
import { withBase } from 'vitepress'
defineProps({ number: String, slides: Boolean, anchor: String })
</script>

<template>
  <div class="modes" aria-label="阅读方式">
    <span v-if="!slides" aria-current="page">整讲笔记</span>
    <a v-else :href="withBase('/lectures/' + number + '.html' + (anchor ? '#' + anchor : ''))">整讲笔记</a>
    <span v-if="slides" aria-current="page">逐页精讲</span>
    <a v-else :href="withBase('/slides/' + number + '.html')">逐页精讲</a>
  </div>
</template>

<style scoped>
.modes { display:inline-flex;flex:none;padding:3px;border-radius:9px;background:var(--vp-c-bg-soft);font-size:13px;line-height:24px }
.modes a,.modes span { padding:3px 9px;text-decoration:none;font-weight:550;color:var(--vp-c-text-2) }
.modes a:hover { color:var(--vp-c-brand-1) }
.modes span { border-radius:6px;background:var(--vp-c-bg);color:var(--vp-c-brand-1);box-shadow:var(--vp-shadow-1) }
.vp-doc .modes { margin-top:15px }
@media(max-width:520px){.modes a,.modes span{padding-inline:6px}}
</style>
