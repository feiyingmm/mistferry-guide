<script setup>
import { ref } from 'vue'
import { withBase } from 'vitepress'
const props = defineProps({ src: { type: String, required: true }, caption: { type: String, required: true } })
const modal = ref(null)
const open = () => modal.value?.showModal()
</script>

<template>
  <figure class="app-shot">
    <button class="shot-open" type="button" :aria-label="'放大截图，' + caption" @click="open">
      <img :src="withBase(src)" :alt="caption" loading="lazy" decoding="async" />
      <span class="shot-hint">点击看大图</span>
    </button>
    <figcaption>{{ caption }}</figcaption>
    <dialog ref="modal" class="shot-dialog" @click="modal?.close()">
      <button class="shot-close" type="button" aria-label="关闭截图" @click="modal?.close()">关闭 ×</button>
      <img :src="withBase(src)" :alt="caption" @click.stop />
      <p>{{ caption }}</p>
    </dialog>
  </figure>
</template>
