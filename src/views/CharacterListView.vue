<script setup lang="ts">
import { useRouter } from 'vue-router'
import { characters } from '@/services/world'
import { useAuthStore } from '@/stores/auth'
const router = useRouter(); const auth = useAuthStore()
function choose(id: string) { auth.selectCharacter(id); router.push('/adventure') }
</script><template><main class="character-select"><header><p class="overline">角色管理</p><h1>选择角色</h1><p>每个角色拥有独立的职业、装备与冒险记录。</p></header><section class="character-grid"><article v-for="character in characters" :key="character.id" class="character-card"><div class="character-avatar">{{ character.avatar }}</div><div><h2>{{ character.name }}</h2><p>Lv.{{ character.level }} · {{ character.profession }}</p><dl><div><dt>战力</dt><dd>{{ character.power.toLocaleString() }}</dd></div><div><dt>金币</dt><dd>{{ character.gold.toLocaleString() }}</dd></div></dl><small>最近游玩：{{ character.lastPlayed }}</small></div><el-button type="primary" @click="choose(character.id)">进入大陆</el-button></article><article class="character-card create-card"><span>+</span><h2>创建新角色</h2><p>选择职业并提交角色信息。</p><el-button @click="router.push('/characters/create')">创建角色</el-button></article></section></main></template>