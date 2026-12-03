<script setup>
import { withBase } from 'vitepress'
const routes = [
  { title: '先看懂界面', body: '逐项解释你截图里的按钮、数字与状态。', path: '/start/screens' },
  { title: '自己输入订阅', body: '从一条原始订阅开始，再合并多个机场。', path: '/start/manual' },
  { title: '从 GitHub 配置', body: '申请令牌、取得恢复密钥，给新设备配对。', path: '/start/github' }
]
</script>
<template>
  <div class="start-routes">
    <a v-for="route in routes" :key="route.path" :href="withBase(route.path + '.html')">
      <strong>{{ route.title }} <span aria-hidden="true">↗</span></strong><span>{{ route.body }}</span>
    </a>
  </div>
</template>
