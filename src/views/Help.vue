<template>
  <div class="help-page">
    <div class="page-header">
      <h1 class="page-title">游戏帮助</h1>
      <p class="page-subtitle">了解三国杀网页版的玩法和规则</p>
    </div>

    <div class="help-content">
      <div class="help-sidebar">
        <div class="sidebar-nav">
          <div
            v-for="item in navItems"
            :key="item.id"
            class="nav-item"
            :class="{ active: activeNav === item.id }"
            @click="scrollToSection(item.id)"
          >
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.label }}</span>
          </div>
        </div>

        <div class="sidebar-actions">
          <GameButton
            variant="primary"
            size="normal"
            icon="ArrowLeft"
            @click="goBack"
          >
            返回首页
          </GameButton>
        </div>
      </div>

      <div class="help-sections">
        <section id="intro" class="help-section">
          <h2 class="section-title">
            <el-icon><InfoFilled /></el-icon>
            游戏介绍
          </h2>
          <div class="section-content">
            <p>
              三国杀网页版是一款以中国三国历史为背景的卡牌策略游戏。玩家将扮演一名三国时期的武将，
              通过运用手中的卡牌和武将技能，与其他玩家进行策略对抗，最终击败所有对手获得胜利。
            </p>
            <div class="feature-highlight">
              <div class="highlight-item">
                <div class="highlight-icon">🎴</div>
                <h4>丰富的卡牌</h4>
                <p>基础牌、装备牌、锦囊牌三大类卡牌，每张牌都有独特的效果</p>
              </div>
              <div class="highlight-item">
                <div class="highlight-icon">⚔️</div>
                <h4>海量武将</h4>
                <p>魏蜀吴群四大势力，每位武将都有专属技能和战术定位</p>
              </div>
              <div class="highlight-item">
                <div class="highlight-icon">🎨</div>
                <h4>自制武将</h4>
                <p>自由创建属于你的专属武将，自定义技能、血量、阵营</p>
              </div>
            </div>
          </div>
        </section>

        <section id="basic-rules" class="help-section">
          <h2 class="section-title">
            <el-icon><Document /></el-icon>
            基础规则
          </h2>
          <div class="section-content">
            <div class="rule-steps">
              <div class="step-item">
                <div class="step-number">1</div>
                <div class="step-content">
                  <h4>选择武将</h4>
                  <p>游戏开始前，玩家需要选择一名武将。每位武将有不同的血量上限和专属技能。</p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">2</div>
                <div class="step-content">
                  <h4>回合流程</h4>
                  <p>
                    每位玩家的回合分为：准备阶段 → 判定阶段 → 摸牌阶段 → 出牌阶段 → 弃牌阶段 → 结束阶段。
                    在出牌阶段，玩家可以使用手牌进行各种操作。
                  </p>
                </div>
              </div>
              <div class="step-item">
                <div class="step-number">3</div>
                <div class="step-content">
                  <h4>胜负条件</h4>
                  <p>玩家通过使用卡牌和技能来降低其他玩家的血量。当一名玩家的血量降到0且没有【桃】可以恢复时，
                    该玩家阵亡。最后存活的玩家获得胜利。</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="card-types" class="help-section">
          <h2 class="section-title">
            <el-icon><Collection /></el-icon>
            卡牌类型
          </h2>
          <div class="section-content">
            <div class="card-type-tabs">
              <el-tabs v-model="activeCardType">
                <el-tab-pane label="基础牌" name="basic">
                  <div class="card-examples">
                    <div class="card-example">
                      <div class="example-icon kill">⚔️</div>
                      <h4>杀</h4>
                      <p>出牌阶段，对一名其他角色使用。对目标角色造成1点伤害。</p>
                      <el-tag type="danger">伤害牌</el-tag>
                    </div>
                    <div class="card-example">
                      <div class="example-icon dodge">🛡️</div>
                      <h4>闪</h4>
                      <p>当你需要躲避【杀】或【万箭齐发】时，可以使用此牌。</p>
                      <el-tag type="info">防御牌</el-tag>
                    </div>
                    <div class="card-example">
                      <div class="example-icon heal">🍑</div>
                      <h4>桃</h4>
                      <p>出牌阶段，对自己使用。回复1点体力。</p>
                      <el-tag type="success">恢复牌</el-tag>
                    </div>
                    <div class="card-example">
                      <div class="example-icon wine">🍶</div>
                      <h4>酒</h4>
                      <p>出牌阶段，对自己使用。本回合下一张【杀】伤害+1。</p>
                      <el-tag type="warning">增益牌</el-tag>
                    </div>
                  </div>
                </el-tab-pane>

                <el-tab-pane label="装备牌" name="equip">
                  <div class="card-examples">
                    <div class="card-example">
                      <div class="example-icon weapon">🏹</div>
                      <h4>武器</h4>
                      <p>装备后可以改变攻击范围或获得特殊效果。如：诸葛连弩、青龙偃月刀等。</p>
                      <el-tag type="primary">武器</el-tag>
                    </div>
                    <div class="card-example">
                      <div class="example-icon armor">🛡️</div>
                      <h4>防具</h4>
                      <p>装备后可以提供防御效果。如：八卦阵、仁王盾等。</p>
                      <el-tag type="success">防具</el-tag>
                    </div>
                    <div class="card-example">
                      <div class="example-icon horse">🐴</div>
                      <h4>马</h4>
                      <p>分为进攻马和防御马，可以改变与其他玩家的距离计算。</p>
                      <el-tag type="warning">坐骑</el-tag>
                    </div>
                  </div>
                </el-tab-pane>

                <el-tab-pane label="锦囊牌" name="trick">
                  <div class="card-examples">
                    <div class="card-example">
                      <div class="example-icon aoe">🐘</div>
                      <h4>群体锦囊</h4>
                      <p>如【南蛮入侵】、【万箭齐发】等，对多名玩家产生效果。</p>
                      <el-tag type="danger">群体</el-tag>
                    </div>
                    <div class="card-example">
                      <div class="example-icon single">🤚</div>
                      <h4>单体锦囊</h4>
                      <p>如【顺手牵羊】、【过河拆桥】、【决斗】等，对单个玩家产生效果。</p>
                      <el-tag type="info">单体</el-tag>
                    </div>
                    <div class="card-example">
                      <div class="example-icon delay">🎵</div>
                      <h4>延时锦囊</h4>
                      <p>如【乐不思蜀】、【闪电】等，放置在玩家判定区，在下回合触发。</p>
                      <el-tag type="warning">延时</el-tag>
                    </div>
                  </div>
                </el-tab-pane>
              </el-tabs>
            </div>
          </div>
        </section>

        <section id="skill-types" class="help-section">
          <h2 class="section-title">
            <el-icon><Lightning /></el-icon>
            技能类型
          </h2>
          <div class="section-content">
            <div class="skill-types">
              <div class="skill-type-card primary">
                <div class="skill-icon">🔵</div>
                <h4>主动技能</h4>
                <p>需要玩家手动触发的技能。通常在出牌阶段使用，可能需要消耗手牌或满足特定条件。</p>
                <div class="skill-example">
                  <strong>例如：</strong>周瑜的【反间】、孙权的【制衡】
                </div>
              </div>
              <div class="skill-type-card success">
                <div class="skill-icon">🟢</div>
                <h4>被动技能</h4>
                <p>自动触发的技能。无需玩家操作，满足条件时自动生效。</p>
                <div class="skill-example">
                  <strong>例如：</strong>关羽的【武圣】、诸葛亮的【空城】
                </div>
              </div>
              <div class="skill-type-card danger">
                <div class="skill-icon">🔴</div>
                <h4>限定技能</h4>
                <p>每局游戏只能使用一次的强力技能。使用后该技能在本局游戏中无法再次使用。</p>
                <div class="skill-example">
                  <strong>例如：</strong>部分武将的特殊大招技能
                </div>
              </div>
              <div class="skill-type-card warning">
                <div class="skill-icon">🟠</div>
                <h4>觉醒技能</h4>
                <p>需要满足特定条件才能激活的技能。常见条件包括：血量降低到一定程度、使用特定卡牌等。</p>
                <div class="skill-example">
                  <strong>例如：</strong>血量降至2点时觉醒获得新技能
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faction" class="help-section">
          <h2 class="section-title">
            <el-icon><Flag /></el-icon>
            四大势力
          </h2>
          <div class="section-content">
            <div class="faction-grid">
              <div class="faction-card wei">
                <div class="faction-emblem">魏</div>
                <h3>魏国</h3>
                <p>
                  以曹操为首的北方势力。魏国武将多擅长防御和控制，
                  技能往往与伤害反馈、手牌保护相关。
                </p>
                <div class="famous-generals">
                  <span class="general-tag">曹操</span>
                  <span class="general-tag">司马懿</span>
                  <span class="general-tag">郭嘉</span>
                </div>
              </div>

              <div class="faction-card shu">
                <div class="faction-emblem">蜀</div>
                <h3>蜀国</h3>
                <p>
                  以刘备为首的西南势力。蜀国武将多擅长爆发和输出，
                  技能往往与强化攻击、多段伤害相关。
                </p>
                <div class="famous-generals">
                  <span class="general-tag">关羽</span>
                  <span class="general-tag">诸葛亮</span>
                  <span class="general-tag">张飞</span>
                </div>
              </div>

              <div class="faction-card wu">
                <div class="faction-emblem">吴</div>
                <h3>吴国</h3>
                <p>
                  以孙权为首的江东势力。吴国武将多擅长平衡和辅助，
                  技能往往与手牌控制、防御反击相关。
                </p>
                <div class="famous-generals">
                  <span class="general-tag">孙权</span>
                  <span class="general-tag">周瑜</span>
                  <span class="general-tag">陆逊</span>
                </div>
              </div>

              <div class="faction-card qun">
                <div class="faction-emblem">群</div>
                <h3>群雄</h3>
                <p>
                  不属于三大势力的其他武将。群雄武将技能多样，
                  往往有独特的机制和强力的特殊效果。
                </p>
                <div class="famous-generals">
                  <span class="general-tag">吕布</span>
                  <span class="general-tag">张角</span>
                  <span class="general-tag">华佗</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="tips" class="help-section">
          <h2 class="section-title">
            <el-icon><Bulb /></el-icon>
            游戏技巧
          </h2>
          <div class="section-content">
            <div class="tips-list">
              <div class="tip-item">
                <div class="tip-number">01</div>
                <div class="tip-content">
                  <h4>了解你的武将</h4>
                  <p>在选择武将前，仔细阅读武将技能描述。了解技能的触发条件、使用时机和效果，
                    这是制定战术的基础。</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-number">02</div>
                <div class="tip-content">
                  <h4>合理保留手牌</h4>
                  <p>不要过早用光所有手牌。保留一些【闪】和【桃】可以在关键时刻保护自己。
                    弃牌阶段只需要保留当前体力数的手牌。</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-number">03</div>
                <div class="tip-content">
                  <h4>观察对手状态</h4>
                  <p>注意观察其他玩家的手牌数量、血量和装备情况。血量低的玩家可能是优先目标，
                    但也要小心他们可能保留的反击手段。</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-number">04</div>
                <div class="tip-content">
                  <h4>善用装备优势</h4>
                  <p>装备牌可以提供持续的增益效果。武器可以改变攻击范围，
                    防具可以提供防御，马可以改变距离计算。</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-number">05</div>
                <div class="tip-content">
                  <h4>锦囊牌的时机</h4>
                  <p>锦囊牌往往有扭转战局的效果。群体锦囊要注意使用时机，
                    避免误伤友军。延时锦囊可以限制强力对手的行动。</p>
                </div>
              </div>
              <div class="tip-item">
                <div class="tip-number">06</div>
                <div class="tip-content">
                  <h4>创造属于你的武将</h4>
                  <p>使用自制武将功能，创建符合你战术风格的专属武将。
                    你可以设计独特的技能组合，创造全新的游戏体验。</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, h } from 'vue'
import { useRouter } from 'vue-router'
import GameButton from '@/components/GameButton.vue'
import {
  InfoFilled,
  Document,
  Collection,
  Lightning,
  Flag,
  Bulb,
  ArrowLeft
} from '@element-plus/icons-vue'

const router = useRouter()

const activeNav = ref('intro')
const activeCardType = ref('basic')

const navItems = [
  { id: 'intro', label: '游戏介绍', icon: 'InfoFilled' },
  { id: 'basic-rules', label: '基础规则', icon: 'Document' },
  { id: 'card-types', label: '卡牌类型', icon: 'Collection' },
  { id: 'skill-types', label: '技能类型', icon: 'Lightning' },
  { id: 'faction', label: '四大势力', icon: 'Flag' },
  { id: 'tips', label: '游戏技巧', icon: 'Bulb' }
]

const scrollToSection = (sectionId: string) => {
  activeNav.value = sectionId
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.help-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.page-header {
  text-align: center;
  padding: 30px;
  background: linear-gradient(180deg, rgba(26, 26, 46, 0.95), rgba(15, 52, 96, 0.9));
  border-bottom: 2px solid rgba(212, 175, 55, 0.3);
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

.help-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.help-sidebar {
  width: 280px;
  padding: 20px;
  background: linear-gradient(180deg, rgba(15, 52, 96, 0.9), rgba(26, 26, 46, 0.95));
  border-right: 1px solid rgba(212, 175, 55, 0.2);
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.nav-item:hover:not(.active) {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.nav-item.active {
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(255, 215, 0, 0.1));
  color: var(--accent-color);
  border-left: 3px solid var(--accent-color);
}

.nav-item .el-icon {
  font-size: 1.2rem;
}

.sidebar-actions {
  margin-top: auto;
  display: flex;
  justify-content: center;
}

.help-sections {
  flex: 1;
  overflow-y: auto;
  padding: 30px 40px;
}

.help-section {
  margin-bottom: 50px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.8rem;
  color: var(--text-primary);
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid rgba(212, 175, 55, 0.3);
}

.section-title .el-icon {
  color: var(--accent-color);
  font-size: 1.5rem;
}

.section-content {
  color: var(--text-secondary);
  line-height: 1.8;
}

/* Feature Highlight */
.feature-highlight {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 30px;
}

.highlight-item {
  text-align: center;
  padding: 30px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.highlight-icon {
  font-size: 3rem;
  margin-bottom: 15px;
}

.highlight-item h4 {
  color: var(--text-primary);
  margin-bottom: 10px;
}

/* Rule Steps */
.rule-steps {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.step-item {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  border-left: 4px solid var(--accent-color);
}

.step-number {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent-color), #ffed4a);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  flex-shrink: 0;
}

.step-content h4 {
  color: var(--text-primary);
  margin-bottom: 8px;
  font-size: 1.2rem;
}

/* Card Examples */
.card-examples {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.card-example {
  padding: 20px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  border: 1px solid rgba(212, 175, 55, 0.2);
  text-align: center;
}

.example-icon {
  font-size: 2.5rem;
  margin-bottom: 15px;
}

.card-example h4 {
  color: var(--text-primary);
  margin-bottom: 10px;
}

.card-example p {
  margin-bottom: 12px;
  font-size: 0.9rem;
}

/* Skill Types */
.skill-types {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 25px;
}

.skill-type-card {
  padding: 25px;
  border-radius: 12px;
  border: 1px solid;
}

.skill-type-card.primary {
  background: linear-gradient(135deg, rgba(52, 152, 219, 0.1), rgba(41, 128, 185, 0.1));
  border-color: rgba(52, 152, 219, 0.3);
}

.skill-type-card.success {
  background: linear-gradient(135deg, rgba(46, 204, 113, 0.1), rgba(39, 174, 96, 0.1));
  border-color: rgba(46, 204, 113, 0.3);
}

.skill-type-card.danger {
  background: linear-gradient(135deg, rgba(231, 76, 60, 0.1), rgba(192, 57, 43, 0.1));
  border-color: rgba(231, 76, 60, 0.3);
}

.skill-type-card.warning {
  background: linear-gradient(135deg, rgba(243, 156, 18, 0.1), rgba(214, 137, 16, 0.1));
  border-color: rgba(243, 156, 18, 0.3);
}

.skill-icon {
  font-size: 2rem;
  margin-bottom: 15px;
}

.skill-type-card h4 {
  color: var(--text-primary);
  margin-bottom: 10px;
  font-size: 1.2rem;
}

.skill-example {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid rgba(212, 175, 55, 0.2);
  font-size: 0.9rem;
  font-style: italic;
}

/* Faction Grid */
.faction-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.faction-card {
  padding: 25px;
  border-radius: 12px;
  text-align: center;
}

.faction-card.wei {
  background: linear-gradient(135deg, rgba(65, 105, 225, 0.15), rgba(65, 105, 225, 0.05));
  border: 1px solid rgba(65, 105, 225, 0.3);
}

.faction-card.shu {
  background: linear-gradient(135deg, rgba(220, 20, 60, 0.15), rgba(220, 20, 60, 0.05));
  border: 1px solid rgba(220, 20, 60, 0.3);
}

.faction-card.wu {
  background: linear-gradient(135deg, rgba(34, 139, 34, 0.15), rgba(34, 139, 34, 0.05));
  border: 1px solid rgba(34, 139, 34, 0.3);
}

.faction-card.qun {
  background: linear-gradient(135deg, rgba(153, 50, 204, 0.15), rgba(153, 50, 204, 0.05));
  border: 1px solid rgba(153, 50, 204, 0.3);
}

.faction-emblem {
  width: 60px;
  height: 60px;
  margin: 0 auto 15px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent-color), #ffed4a);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
}

.faction-card h3 {
  color: var(--text-primary);
  margin-bottom: 10px;
}

.famous-generals {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 15px;
}

.general-tag {
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  font-size: 0.85rem;
  color: var(--text-primary);
}

/* Tips List */
.tips-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 25px;
}

.tip-item {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.tip-number {
  font-size: 2rem;
  font-weight: bold;
  color: var(--accent-color);
  opacity: 0.6;
  flex-shrink: 0;
}

.tip-content h4 {
  color: var(--text-primary);
  margin-bottom: 8px;
}

/* Tabs Override */
.card-type-tabs :deep(.el-tabs__nav-wrap::after) {
  background-color: rgba(212, 175, 55, 0.3);
}

.card-type-tabs :deep(.el-tabs__item) {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.card-type-tabs :deep(.el-tabs__item.is-active) {
  color: var(--accent-color);
}

.card-type-tabs :deep(.el-tabs__active-bar) {
  background-color: var(--accent-color);
}

/* Responsive */
@media (max-width: 1200px) {
  .help-sidebar {
    width: 240px;
  }

  .feature-highlight {
    grid-template-columns: 1fr;
  }

  .skill-types {
    grid-template-columns: 1fr;
  }

  .faction-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .tips-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 900px) {
  .help-content {
    flex-direction: column;
  }

  .help-sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid rgba(212, 175, 55, 0.2);
  }

  .sidebar-nav {
    flex-direction: row;
    flex-wrap: wrap;
  }

  .nav-item {
    flex: 1;
    min-width: 150px;
    justify-content: center;
  }

  .help-sections {
    padding: 20px;
  }

  .step-item {
    flex-direction: column;
    text-align: center;
  }

  .step-number {
    margin: 0 auto;
  }

  .card-examples {
    grid-template-columns: 1fr;
  }

  .faction-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .page-header {
    padding: 20px;
  }

  .section-title {
    font-size: 1.5rem;
  }

  .sidebar-nav {
    flex-direction: column;
  }

  .nav-item {
    min-width: auto;
    justify-content: flex-start;
  }
}
</style>
