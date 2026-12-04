<script setup>
import { computed } from 'vue'
import AppShot from './AppShot.vue'
const props = defineProps({
  topic: { type: String, required: true },
  caption: { type: String, default: '' },
  androidDevice: { type: String, default: 'API35 模拟器' },
  buildLabel: { type: String, default: '旧版演示' }
})
const shots={
'ws-conflict':['ws-conflict-windows.jpg','ws-conflict-android.png'],
'ws-history-form':['ws-history-form-windows.jpg','ws-history-form-android.png'],
'ws-history-preview':['ws-history-preview-windows.jpg','ws-history-preview-android.png'],
'ws-combination-form':['ws-combination-form-windows.jpg','ws-combination-form-android.png'],
'ws-switch-alternate':['ws-switch-alternate-windows.jpg','ws-switch-alternate-android.png'],
'ws-overrides':['ws-overrides-windows.jpg','ws-overrides-android.png'],
'ws-override-form':['ws-override-form-windows.jpg','ws-override-form-android.png'],
'ws-yaml-body':['ws-yaml-body-windows.jpg','ws-yaml-body-android.png'],
'ws-js-override':['ws-js-override-windows.jpg','ws-js-override-android.png'],
'ws-js-body':['ws-js-body-windows.jpg','ws-js-body-android.png'],
'ws-originals':['ws-originals-windows.jpg','ws-originals-android.png'],
'ws-original-view':['ws-original-view-windows.jpg','ws-original-view-android.png'],
'ws-github-local-edit':['ws-github-local-edit-windows.jpg','ws-github-local-edit-android.png'],
'ws-sources-multiple':['ws-sources-multiple-windows.jpg','ws-sources-multiple-android.png'],
'ws-source-refresh-menu':['ws-source-refresh-menu-windows.jpg','ws-source-refresh-menu-android.png'],
'ws-combinations':['ws-combinations-windows.jpg','ws-combinations-android.png'],
'ws-imported-cards':['ws-imported-cards-windows.jpg','ws-imported-cards-android.png'],
'ws-card-menu':['ws-card-menu-windows.jpg','ws-card-menu-android.png'],
'ws-custom':['ws-custom-windows.jpg','ws-custom-android.png'],
'ws-group-form':['ws-group-form-windows.jpg','ws-group-form-android.png'],
'ws-rules':['ws-rules-windows.jpg','ws-rules-android.png'],
'ws-rule-form':['ws-rule-form-windows.jpg','ws-rule-form-android.png'],
'ws-manual-list':['ws-manual-list-windows.jpg','ws-manual-list-android.png'],
'ws-fixed-form':['ws-fixed-form-windows.jpg','ws-fixed-form-android.png'],
'ws-fixed-health':['ws-fixed-health-windows.jpg','ws-fixed-health-android.png'],
'ws-references':['ws-references-windows.jpg','ws-references-android.png'],
'ws-provider-options':['ws-provider-options-windows.jpg','ws-provider-options-android.png'],
'workspace-live-profiles':['workspace-live-profiles-windows.png','workspace-live-profiles-android.png'],
'workspace-live-overrides':['workspace-live-overrides-windows.png','workspace-live-overrides-android.png'],
'workspace-live-groups':['workspace-live-groups-windows.png','workspace-live-groups-android.png'],
'workspace-restored-editor':['workspace-restored-editor-windows.png','workspace-restored-editor-android.png'],
'workspace-online-sync':['workspace-online-sync-windows.png','workspace-online-sync-android.png'],
'ws-github-preview':['ws-github-preview-windows.jpg','ws-github-preview-android.png'],
'ws-github-push-confirm':['ws-github-push-confirm-windows.jpg','ws-github-push-confirm-android.png'],
'ws-github-published':['ws-github-published-windows.jpg','ws-github-published-android.png'],
'ws-tools':['ws-tools-windows.jpg','ws-tools-android.png'],
'ws-socks-form':['ws-socks-form-windows.jpg','ws-socks-form-android.png'],
'ws-github-home':['ws-github-home-windows.jpg','ws-github-home-android.png'],
'ws-github-bind':['ws-github-bind-windows.jpg','ws-github-bind-android.png'],
'ws-recovery-form':['ws-recovery-form-windows.jpg','ws-recovery-form-android.png'],
'ws-migration':['ws-migration-windows.jpg','ws-migration-android.png'],
'ws-empty':['ws-empty-windows.jpg','ws-empty-android.png'],
'ws-import-menu':['ws-import-menu-windows.jpg','ws-import-menu-android.png'],
'ws-source-list':['ws-source-list-windows.jpg','ws-source-list-android.png'],
'ws-source-form':['ws-source-form-windows.jpg','ws-source-form-android.png'],
'dashboard':['dashboard.jpg','android-dashboard.png'],'tools':['tools-demo.jpg','android-tools.png'],
'shared':['shared-empty.jpg','android-shared.png'],'source-form':['source-form.jpg','android-source-form.png'],
'fixed-form':['fixed-form.jpg','android-fixed-form.png'],'policy':['policy.jpg','android-policy.png'],
'github-bind':['github-bind.jpg','android-github-bind.png'],'advanced':['advanced.jpg','android-advanced.png'],
'network':['network.jpg','android-network.png'],'dns':['dns-fields.jpg','android-dns-fields.png'],
'general':['general.jpg','android-general.png'],'profiles':['profiles.jpg','android-profiles.png'],
'import-menu':['import-menu.jpg','android-import-menu.png'],'custom':['custom.jpg','android-custom.png'],
'requests':['requests.jpg','android-requests.png'],'resources':['resources.jpg','android-resources.png'],
'theme':['theme.jpg','android-theme.png'],'hotkeys':['hotkeys.jpg',null],
'group-form':['group-form.jpg','android-group-form.png'],'custom-more':['custom-more.jpg','android-custom-more.png'],'sniffer':['sniffer.jpg','android-sniffer.png'],'access-control':[null,'android-access-control.png'],'migration':['shared-bottom-user.png','android-migration.png'],
'backup':['backup.jpg','android-backup.png'],'about':['about.jpg','android-about.png']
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
<div><h4>Windows</h4><AppShot v-if="pair[0]" :src="'/shots/'+pair[0]" :caption="'Windows（'+buildLabel+'）：'+caption" /><p v-else class="platform-only">这是Android专属功能。Windows请按网络设置与域名规则配置分流。</p></div>
<div><h4>Android</h4><AppShot v-if="pair[1]" :src="'/shots/'+pair[1]" :caption="'Android（'+androidDevice+'，'+buildLabel+'）：'+caption" /><p v-else class="platform-only">这是Windows桌面专属功能。Android没有同一入口，手机请使用底部导航、VPN通知与系统设置。</p></div>
</div>
<p class="pair-note">Windows 使用左侧导航，Android 使用底部导航。图片来自真实软件界面，点击可放大。此组版本：{{buildLabel}}；Android 设备：{{androidDevice}}。系统弹窗与厂商后台设置可能不同。</p>
</section>
</template>