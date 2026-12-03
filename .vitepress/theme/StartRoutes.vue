<script setup>
import { withBase } from 'vitepress'
const routes = [
  { title: '先看懂配置', body: '分清来源、组合、组、规则和覆写，再找到实际入口。', path: '/reference/glossary' },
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
