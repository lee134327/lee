import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { authService, type AuthUser, type LoginInput, type RegisterInput } from '@/services/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const ready = ref(true)
  const submitting = ref(false)
  const error = ref('')
  const demo = ref(false)
  const activeCharacterId = ref('')
  const isAuthenticated = computed(() => demo.value || user.value !== null)

  async function login(input: LoginInput) { submitting.value = true; error.value = ''; try { user.value = await authService.login(input) } catch (cause) { error.value = cause instanceof Error ? cause.message : '账号服务暂不可用。' } finally { submitting.value = false } }
  async function register(input: RegisterInput) { submitting.value = true; error.value = ''; try { user.value = await authService.register(input) } catch (cause) { error.value = cause instanceof Error ? cause.message : '账号服务暂不可用。' } finally { submitting.value = false } }
  function enterDemo() { demo.value = true; error.value = '' }
  function selectCharacter(id: string) { activeCharacterId.value = id }
  async function logout() { await authService.logout(); user.value = null; demo.value = false; activeCharacterId.value = '' }
  return { user, ready, submitting, error, demo, activeCharacterId, isAuthenticated, login, register, enterDemo, selectCharacter, logout }
})
