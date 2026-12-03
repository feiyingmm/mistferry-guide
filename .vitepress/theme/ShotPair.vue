<script setup>
import AppShot from './AppShot.vue'
defineProps({topic:{type:String,required:true},caption:{type:String,default:''}})
const shots={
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
</script>
<template>
<section class="shot-pair" :aria-label="caption">
<p class="pair-caption">{{caption}}</p>
<div class="pair-grid">
<div><h4>Windows</h4><AppShot v-if="shots[topic][0]" :src="'/shots/'+shots[topic][0]" :caption="'Windows：'+caption" /><p v-else class="platform-only">这是Android专属功能。Windows请按网络设置与域名规则配置分流。</p></div>
<div><h4>Android</h4><AppShot v-if="shots[topic][1]" :src="'/shots/'+shots[topic][1]" :caption="'Android 模拟器：'+caption" /><p v-else class="platform-only">这是Windows桌面专属功能。Android没有同一入口，手机请使用底部导航、VPN通知与系统设置。</p></div>
</div>
<p class="pair-note">Windows使用左侧导航，Android使用底部导航。图片来自真实演示界面，点击可放大；Android为API35模拟器，系统弹窗与厂商后台设置可能不同。</p>
</section>
</template>