<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore(); const router = useRouter(); const mode = ref<'login' | 'register'>('login'); const formRef = ref<FormInstance>(); const form = reactive({ displayName: '', email: '', password: '', confirmPassword: '' })
const rules: FormRules = { displayName: [{ required: true, message: '请输入账号昵称', trigger: 'blur' }], email: [{ required: true, message: '请输入邮箱', trigger: 'blur' }, { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }], password: [{ required: true, message: '请输入密码', trigger: 'blur' }, { min: 6, message: '密码至少 6 位', trigger: 'blur' }], confirmPassword: [{ validator: (_r, value, done) => value === form.password ? done() : done(new Error('两次密码不一致')), trigger: 'blur' }] }
async function submit() { const valid = await formRef.value?.validate().catch(() => false); if (!valid) return; if (mode.value === 'login') await auth.login(form); else await auth.register(form) }
function demo() { auth.enterDemo(); router.push('/characters') }
</script>
<template>
    <main class="login-page">
        <section class="login-intro">
            <p class="overline">MMORPG 前端原型</p>
            <h1>摸鱼大陆</h1>
            <p>创建属于你的角色，整理装备，在交易行寻找所需物品，并与其他冒险者交流。</p>
            <ul>
                <li>角色、属性与装备展示</li>
                <li>交易行买卖流程预览</li>
                <li>世界频道与档案馆</li>
            </ul>
        </section>
        <section class="login-card">
            <h2>{{ mode === 'login' ? '账号登录' : '注册账号' }}</h2>
            <div class="tab-switch"><button :class="{ active: mode === 'login' }"
                    @click="mode = 'login'">登录</button><button :class="{ active: mode === 'register' }"
                    @click="mode = 'register'">注册</button></div><el-form ref="formRef" :model="form" :rules="rules"
                label-position="top"><el-form-item v-if="mode === 'register'" label="账号昵称" prop="displayName"><el-input
                        v-model="form.displayName" /></el-form-item><el-form-item label="邮箱" prop="email"><el-input
                        v-model="form.email" /></el-form-item><el-form-item label="密码" prop="password"><el-input
                        v-model="form.password" type="password" show-password /></el-form-item><el-form-item
                    v-if="mode === 'register'" label="确认密码" prop="confirmPassword"><el-input
                        v-model="form.confirmPassword" type="password" show-password /></el-form-item>
                <p v-if="auth.error" class="form-error">{{ auth.error }}</p><el-button class="primary-button"
                    :loading="auth.submitting" @click="submit">{{ mode === 'login' ? '登录' : '注册' }}</el-button>
            </el-form>
            <div class="divider">或</div><button class="demo-button" @click="demo">进入静态演示</button>
            <p class="muted">账号接口尚未接入；演示入口仅用于查看前端页面与交互。</p>
        </section>
    </main>
</template>