<template>
  <div class="custom-general-page">
    <div class="page-header">
      <h1 class="page-title">自制武将</h1>
      <p class="page-subtitle">创建属于你的专属武将</p>
    </div>

    <div class="page-content">
      <div class="form-section">
        <el-card class="form-card">
          <template #header>
            <div class="card-header">
              <h3>武将信息</h3>
              <div class="header-actions">
                <GameButton
                  variant="info"
                  size="small"
                  icon="DocumentCopy"
                  @click="loadTemplate"
                >
                  加载模板
                </GameButton>
                <GameButton
                  variant="secondary"
                  size="small"
                  icon="RefreshRight"
                  @click="resetForm"
                >
                  重置
                </GameButton>
              </div>
            </div>
          </template>

          <el-form
            :model="generalForm"
            :rules="formRules"
            ref="formRef"
            label-width="100px"
          >
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="武将名称" prop="name">
                  <el-input
                    v-model="generalForm.name"
                    placeholder="请输入武将名称"
                    maxlength="8"
                    show-word-limit
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="武将称号" prop="title">
                  <el-input
                    v-model="generalForm.title"
                    placeholder="请输入武将称号"
                    maxlength="12"
                    show-word-limit
                  />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="所属势力" prop="faction">
                  <el-select
                    v-model="generalForm.faction"
                    placeholder="请选择所属势力"
                    style="width: 100%"
                  >
                    <el-option label="魏国" value="魏">
                      <span style="color: #4169e1;">魏国</span>
                    </el-option>
                    <el-option label="蜀国" value="蜀">
                      <span style="color: #dc143c;">蜀国</span>
                    </el-option>
                    <el-option label="吴国" value="吴">
                      <span style="color: #228b22;">吴国</span>
                    </el-option>
                    <el-option label="群雄" value="群">
                      <span style="color: #9932cc;">群雄</span>
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="体力上限" prop="maxHealth">
                  <el-slider
                    v-model="generalForm.maxHealth"
                    :min="1"
                    :max="8"
                    :marks="healthMarks"
                    show-input
                  />
                </el-form-item>
              </el-col>
            </el-row>

            <el-divider content-position="left">技能设置</el-divider>

            <div class="skills-section">
              <div
                v-for="(skill, index) in generalForm.skills"
                :key="skill.id"
                class="skill-item"
              >
                <div class="skill-header">
                  <h4>技能 {{ index + 1 }}</h4>
                  <GameButton
                    v-if="generalForm.skills.length > 1"
                    variant="danger"
                    size="small"
                    icon="Delete"
                    @click="removeSkill(index)"
                  >
                    删除
                  </GameButton>
                </div>

                <el-row :gutter="15">
                  <el-col :span="8">
                    <el-form-item label="技能名称">
                      <el-input
                        v-model="skill.name"
                        placeholder="请输入技能名称"
                        maxlength="8"
                      />
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="技能类型">
                      <el-select
                        v-model="skill.type"
                        placeholder="请选择技能类型"
                        style="width: 100%"
                      >
                        <el-option label="主动技能" value="主动">
                          <el-tag type="primary" size="small">主动</el-tag>
                        </el-option>
                        <el-option label="被动技能" value="被动">
                          <el-tag type="success" size="small">被动</el-tag>
                        </el-option>
                        <el-option label="限定技能" value="限定">
                          <el-tag type="danger" size="small">限定</el-tag>
                        </el-option>
                        <el-option label="觉醒技能" value="觉醒">
                          <el-tag type="warning" size="small">觉醒</el-tag>
                        </el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="技能台词">
                      <el-input
                        v-model="skill.voice"
                        placeholder="请输入技能台词"
                        maxlength="20"
                      />
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-form-item label="技能描述">
                  <el-input
                    v-model="skill.description"
                    type="textarea"
                    :rows="2"
                    placeholder="请输入技能详细描述"
                    maxlength="100"
                    show-word-limit
                  />
                </el-form-item>

                <el-divider v-if="index < generalForm.skills.length - 1" />
              </div>

              <el-button
                type="primary"
                :disabled="generalForm.skills.length >= 4"
                @click="addSkill"
                class="add-skill-btn"
              >
                <el-icon><Plus /></el-icon>
                添加技能 (最多4个)
              </el-button>
            </div>

            <el-divider />

            <div class="form-actions">
              <GameButton
                variant="secondary"
                size="normal"
                icon="ArrowLeft"
                @click="goBack"
              >
                返回
              </GameButton>
              <GameButton
                variant="info"
                size="normal"
                icon="View"
                @click="previewGeneral"
              >
                预览
              </GameButton>
              <GameButton
                variant="primary"
                size="normal"
                icon="Check"
                @click="saveGeneral"
              >
                保存武将
              </GameButton>
            </div>
          </el-form>
        </el-card>
      </div>

      <div class="preview-section">
        <el-card class="preview-card">
          <template #header>
            <h3>武将预览</h3>
          </template>

          <div class="preview-container">
            <div class="preview-empty" v-if="!previewGeneralData">
              <el-icon class="empty-icon"><Picture /></el-icon>
              <p>点击"预览"按钮查看武将效果</p>
            </div>

            <div class="preview-content" v-else>
              <GeneralCard
                :general="previewGeneralData"
                :size="'large'"
              />
            </div>
          </div>
        </el-card>

        <el-card class="saved-generals-card" v-if="savedGenerals.length > 0">
          <template #header>
            <div class="card-header">
              <h3>已保存的武将 ({{ savedGenerals.length }})</h3>
              <GameButton
                v-if="savedGenerals.length > 0"
                variant="danger"
                size="small"
                icon="Delete"
                @click="clearAllGenerals"
              >
                清空全部
              </GameButton>
            </div>
          </template>

          <div class="saved-generals-list">
            <div
              v-for="general in savedGenerals"
              :key="general.id"
              class="saved-general-item"
            >
              <GeneralCard
                :general="general"
                :size="'small'"
              />
              <div class="item-actions">
                <GameButton
                  variant="info"
                  size="small"
                  icon="Edit"
                  @click="editGeneral(general)"
                >
                  编辑
                </GameButton>
                <GameButton
                  variant="danger"
                  size="small"
                  icon="Delete"
                  @click="deleteGeneral(general.id)"
                >
                  删除
                </GameButton>
              </div>
            </div>
          </div>
        </el-card>
      </div>
    </div>

    <el-dialog
      v-model="showTemplateDialog"
      title="选择模板武将"
      width="600px"
    >
      <div class="template-grid">
        <div
          v-for="general in templateGenerals"
          :key="general.id"
          class="template-item"
          @click="selectTemplate(general)"
        >
          <GeneralCard
            :general="general"
            :size="'small'"
          />
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import type { General, Skill } from '@/types'
import GameButton from '@/components/GameButton.vue'
import GeneralCard from '@/components/GeneralCard.vue'
import { generals, factionColors } from '@/data/generals'
import { useGameStore } from '@/stores/game'
import { voiceService } from '@/services/voiceService'
import { v4 as uuidv4 } from 'uuid'

const router = useRouter()
const gameStore = useGameStore()

const formRef = ref<FormInstance>()
const previewGeneralData = ref<General | null>(null)
const showTemplateDialog = ref(false)

const templateGenerals = computed(() => generals)

const savedGenerals = computed(() => gameStore.customGenerals)

const healthMarks: Record<number, string> = {
  1: '1血',
  2: '2血',
  3: '3血',
  4: '4血',
  5: '5血',
  6: '6血',
  7: '7血',
  8: '8血'
}

interface GeneralForm {
  name: string
  title: string
  faction: '魏' | '蜀' | '吴' | '群'
  maxHealth: number
  skills: Skill[]
}

const generalForm = reactive<GeneralForm>({
  name: '',
  title: '',
  faction: '蜀',
  maxHealth: 4,
  skills: [
    {
      id: uuidv4(),
      name: '',
      description: '',
      type: '被动',
      effect: {
        type: 'special',
        target: 'self'
      },
      voice: ''
    }
  ]
})

const formRules: FormRules = {
  name: [
    { required: true, message: '请输入武将名称', trigger: 'blur' },
    { min: 1, max: 8, message: '名称长度在1-8个字符之间', trigger: 'blur' }
  ],
  title: [
    { required: true, message: '请输入武将称号', trigger: 'blur' },
    { min: 1, max: 12, message: '称号长度在1-12个字符之间', trigger: 'blur' }
  ],
  faction: [
    { required: true, message: '请选择所属势力', trigger: 'change' }
  ]
}

const addSkill = () => {
  if (generalForm.skills.length >= 4) {
    ElMessage.warning('最多只能添加4个技能')
    return
  }

  generalForm.skills.push({
    id: uuidv4(),
    name: '',
    description: '',
    type: '被动',
    effect: {
      type: 'special',
      target: 'self'
    },
    voice: ''
  })
}

const removeSkill = (index: number) => {
  if (generalForm.skills.length <= 1) {
    ElMessage.warning('至少需要保留一个技能')
    return
  }
  generalForm.skills.splice(index, 1)
}

const goBack = () => {
  router.push('/')
}

const generateAvatarUrl = () => {
  const factionPrompts: Record<string, string> = {
    '魏': 'Chinese%20Three%20Kingdoms%20general%20Wei%20kingdom%20royal%20blue%20attire%20traditional%20Chinese%20art%20style',
    '蜀': 'Chinese%20Three%20Kingdoms%20general%20Shu%20kingdom%20red%20attire%20brave%20warrior%20traditional%20Chinese%20art%20style',
    '吴': 'Chinese%20Three%20Kingdoms%20general%20Wu%20kingdom%20green%20river%20attire%20strategic%20traditional%20Chinese%20art%20style',
    '群': 'Chinese%20Three%20Kingdoms%20general%20Yuan%20kingdom%20purple%20mystical%20attire%20traditional%20Chinese%20art%20style'
  }

  return `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${factionPrompts[generalForm.faction]}&image_size=square`
}

const createGeneralFromForm = (): General => {
  return {
    id: uuidv4(),
    name: generalForm.name,
    title: generalForm.title,
    faction: generalForm.faction,
    maxHealth: generalForm.maxHealth,
    currentHealth: generalForm.maxHealth,
    skills: generalForm.skills.map(s => ({
      id: s.id,
      name: s.name || '未命名技能',
      description: s.description || '暂无描述',
      type: s.type,
      effect: s.effect,
      voice: s.voice
    })),
    avatar: generateAvatarUrl(),
    isCustom: true
  }
}

const previewGeneral = () => {
  if (!generalForm.name || !generalForm.title) {
    ElMessage.warning('请先填写武将名称和称号')
    return
  }

  previewGeneralData.value = createGeneralFromForm()
  
  if (previewGeneralData.value.skills.length > 0 && previewGeneralData.value.skills[0].voice) {
    voiceService.playSkillVoice(
      previewGeneralData.value.skills[0].name,
      previewGeneralData.value.skills[0].voice
    )
  }
}

const saveGeneral = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return

  const newGeneral = createGeneralFromForm()
  
  gameStore.addCustomGeneral(newGeneral)
  
  ElMessage.success(`武将 "${newGeneral.name}" 保存成功！`)
  
  if (generalForm.skills.length > 0 && generalForm.skills[0].voice) {
    voiceService.playSkillVoice(
      generalForm.skills[0].name,
      generalForm.skills[0].voice
    )
  }
  
  resetForm()
}

const resetForm = () => {
  generalForm.name = ''
  generalForm.title = ''
  generalForm.faction = '蜀'
  generalForm.maxHealth = 4
  generalForm.skills = [
    {
      id: uuidv4(),
      name: '',
      description: '',
      type: '被动',
      effect: {
        type: 'special',
        target: 'self'
      },
      voice: ''
    }
  ]
  previewGeneralData.value = null
}

const loadTemplate = () => {
  showTemplateDialog.value = true
}

const selectTemplate = (general: General) => {
  generalForm.name = general.name
  generalForm.title = general.title
  generalForm.faction = general.faction
  generalForm.maxHealth = general.maxHealth
  generalForm.skills = general.skills.map(s => ({
    ...s,
    id: uuidv4()
  }))
  
  showTemplateDialog.value = false
  ElMessage.success(`已加载 ${general.name} 模板`)
}

const editGeneral = (general: General) => {
  generalForm.name = general.name
  generalForm.title = general.title
  generalForm.faction = general.faction
  generalForm.maxHealth = general.maxHealth
  generalForm.skills = general.skills.map(s => ({
    ...s,
    id: uuidv4()
  }))
  
  gameStore.removeCustomGeneral(general.id)
  ElMessage.info(`正在编辑 ${general.name}，修改后请重新保存`)
}

const deleteGeneral = (generalId: string) => {
  ElMessageBox.confirm('确定要删除这个武将吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    gameStore.removeCustomGeneral(generalId)
    ElMessage.success('删除成功')
  }).catch(() => {
    // 用户取消
  })
}

const clearAllGenerals = () => {
  ElMessageBox.confirm('确定要清空所有自制武将吗？此操作不可恢复！', '警告', {
    confirmButtonText: '确定清空',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    const generalsCopy = [...savedGenerals.value]
    generalsCopy.forEach(g => gameStore.removeCustomGeneral(g.id))
    ElMessage.success('已清空所有自制武将')
  }).catch(() => {
    // 用户取消
  })
}

onMounted(() => {
  // Load saved generals if any
})
</script>

<style scoped>
.custom-general-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 30px 50px;
  overflow-y: auto;
}

.page-header {
  text-align: center;
  margin-bottom: 30px;
}

.page-title {
  font-size: 2.5rem;
  color: var(--text-primary);
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.page-subtitle {
  font-size: 1.1rem;
  color: var(--text-secondary);
}

.page-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 30px;
  flex: 1;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  color: var(--text-primary);
}

.header-actions {
  display: flex;
  gap: 10px;
}

.skills-section {
  background: rgba(255, 255, 255, 0.02);
  border-radius: 8px;
  padding: 15px;
}

.skill-item {
  padding: 10px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.skill-header h4 {
  margin: 0;
  color: var(--accent-color);
}

.add-skill-btn {
  width: 100%;
  margin-top: 15px;
  border-radius: 8px;
  background: linear-gradient(135deg, #27ae60, #2ecc71);
  border: none;
}

.add-skill-btn:hover {
  background: linear-gradient(135deg, #2ecc71, #27ae60);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  margin-top: 20px;
}

.preview-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.preview-card,
.saved-generals-card {
  flex: 1;
}

.preview-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 380px;
}

.preview-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  color: var(--text-secondary);
}

.empty-icon {
  font-size: 4rem;
  opacity: 0.3;
}

.preview-content {
  display: flex;
  justify-content: center;
}

.saved-generals-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 15px;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 5px;
}

.saved-general-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 8px;
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.item-actions {
  display: flex;
  gap: 10px;
}

/* Template Dialog */
.template-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 15px;
  max-height: 500px;
  overflow-y: auto;
}

.template-item {
  cursor: pointer;
  transition: all 0.3s ease;
}

.template-item:hover {
  transform: scale(1.05);
}

/* Responsive */
@media (max-width: 1200px) {
  .page-content {
    grid-template-columns: 1fr;
  }

  .preview-section {
    flex-direction: row;
  }

  .preview-card,
  .saved-generals-card {
    flex: 1;
  }
}

@media (max-width: 900px) {
  .custom-general-page {
    padding: 20px 30px;
  }

  .page-title {
    font-size: 2rem;
  }

  .form-actions {
    flex-wrap: wrap;
    justify-content: center;
  }

  .preview-section {
    flex-direction: column;
  }
}

@media (max-width: 768px) {
  .custom-general-page {
    padding: 15px 20px;
  }

  .card-header {
    flex-direction: column;
    gap: 15px;
  }

  .header-actions {
    width: 100%;
    justify-content: center;
  }

  .skill-header {
    flex-direction: column;
    gap: 10px;
  }

  .template-grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  }
}
</style>
