import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AuthLandingView from '@/views/AuthLandingView.vue'
import CharacterListView from '@/views/CharacterListView.vue'
import CharacterCreateView from '@/views/CharacterCreateView.vue'
import GameLayout from '@/layouts/GameLayout.vue'
import HomeView from '@/views/HomeView.vue'
import CharacterView from '@/views/CharacterView.vue'
import AuctionView from '@/views/AuctionView.vue'
import ChatView from '@/views/ChatView.vue'
import ArchiveView from '@/views/ArchiveView.vue'
import SettingsView from '@/views/SettingsView.vue'

export const router = createRouter({ history: createWebHashHistory(), routes: [
  { path: '/', redirect: '/login' }, { path: '/login', component: AuthLandingView },
  { path: '/characters', component: CharacterListView, meta: { auth: true } }, { path: '/characters/create', component: CharacterCreateView, meta: { auth: true } },
  { path: '/', component: GameLayout, meta: { auth: true, character: true }, children: [
    { path: 'adventure', component: HomeView }, { path: 'character', component: CharacterView }, { path: 'auction', component: AuctionView }, { path: 'chat', component: ChatView }, { path: 'archive', component: ArchiveView }, { path: 'settings', component: SettingsView },
  ] }, { path: '/:pathMatch(.*)*', redirect: '/login' },
] })
router.beforeEach((to) => { const auth = useAuthStore(); if (to.meta.auth && !auth.isAuthenticated) return '/login'; if (to.meta.character && !auth.activeCharacterId) return '/characters'; if (to.path === '/login' && auth.isAuthenticated) return auth.activeCharacterId ? '/adventure' : '/characters' })
