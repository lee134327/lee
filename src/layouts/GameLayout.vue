<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { characters } from '@/services/world'
const auth = useAuthStore(); const router = useRouter()
const character = computed(() => characters.find((item) => item.id === auth.activeCharacterId) ?? characters[0])
async function logout() { await auth.logout(); router.push('/login') }
</script>
<template><div class="app-layout"><header class="app-header"><RouterLink to="/adventure" class="logo">摸鱼大陆 <small>FISHLAND</small></RouterLink><div class="current-character"><b>{{ character.name }}</b><span>Lv.{{ character.level }} · {{ character.profession }}</span></div><div class="header-actions"><RouterLink to="/characters">切换角色</RouterLink><button @click="logout">退出</button></div></header><div class="app-body"><nav class="side-nav"><RouterLink to="/adventure">冒险大厅</RouterLink><RouterLink to="/character">角色与装备</RouterLink><RouterLink to="/auction">交易行</RouterLink><RouterLink to="/chat">聊天</RouterLink><RouterLink to="/archive">档案馆</RouterLink><RouterLink to="/settings">设置</RouterLink></nav><main class="page-content"><RouterView /></main></div></div></template>