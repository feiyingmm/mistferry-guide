<script setup>
import { computed } from 'vue'
import AppShot from './AppShot.vue'
const props = defineProps({
  topic: { type: String, required: true },
  caption: { type: String, default: '' },
  androidDevice: { type: String, default: 'API35 模拟器' }
})
const shots={
'workspace-live-profiles':['workspace-live-profiles-windows.png','workspace-live-profiles-android.png'],
'workspace-live-overrides':['workspace-live-overrides-windows.png','workspace-live-overrides-android.png'],
'workspace-live-groups':['workspace-live-groups-windows.png','workspace-live-groups-android.png'],
'workspace-restored-editor':['workspace-restored-editor-windows.png','workspace-restored-editor-android.png'],
'workspace-online-sync':['workspace-online-sync-windows.png','workspace-online-sync-android.png'],
}
const pair = computed(() => {
  const result = shots[props.topic]
  if (!result) throw new Error('未登记截图主题：' + props.topic)
  return result
})
</script>
<template>
<section class="shot-pair" :aria-label="caption">
<p class="pair-caption">{{caption}}</p>
<div class="pair-grid">
<div><h4>Windows</h4><AppShot v-if="pair[0]" :src="'/shots/'+pair[0]" :caption="'Windows：'+caption" /><p v-else class="platform-only">这是Android专属功能。Windows请按网络设置与域名规则配置分流。</p></div>
<div><h4>Android</h4><AppShot v-if="pair[1]" :src="'/shots/'+pair[1]" :caption="'Android（'+androidDevice+'）：'+caption" /><p v-else class="platform-only">这是Windows桌面专属功能。Android没有同一入口，手机请使用底部导航、VPN通知与系统设置。</p></div>
</div>
<p class="pair-note">Windows 使用左侧导航，Android 使用底部导航。图片来自真实软件界面，点击可放大。Android 设备：{{androidDevice}}。系统弹窗与厂商后台设置可能不同。</p>
</section>
</template>