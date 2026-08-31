<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { professions } from '@/services/world'
const name = ref(''); const selected = ref('近战')
function submit() { ElMessage.info('角色创建接口尚未接入，当前仅展示创建流程。') }
</script><template><main class="form-page"><p class="overline">角色管理</p><h1>创建角色</h1><el-form label-position="top" class="create-form"><el-form-item label="角色名称"><el-input v-model="name" placeholder="2-12 个字符" /></el-form-item><el-form-item label="选择职业"><div class="profession-grid"><button v-for="item in professions" :key="item.name" class="profession-card" :class="{ selected: selected === item.name }" @click="selected = item.name"><b>{{ item.name }}</b><span>{{ item.role }} · 主属性 {{ item.mainStat }}</span><small>{{ item.description }}</small></button></div></el-form-item><el-button type="primary" @click="submit">确认创建</el-button><RouterLink to="/characters" class="inline-link">返回角色列表</RouterLink></el-form></main></template>