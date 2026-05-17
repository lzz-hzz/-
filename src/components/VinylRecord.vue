<template>
  <div class="vinyl-container" :style="{ width: size + 'px', height: size + 'px' }">
    <div
      class="vinyl-record"
      :class="['vinyl-' + color]"
      :style="{ animationPlayState: spinState }"
    >
      <!-- 沟槽纹理层 -->
      <div class="vinyl-grooves"></div>
      <!-- 反光层 -->
      <div class="vinyl-shine"></div>
      <!-- 中心标签 -->
      <div
        class="vinyl-label"
        :style="labelStyle"
      >
        <div class="vinyl-label-inner">
          <slot name="label">
            <span class="label-title">{{ title }}</span>
          </slot>
        </div>
      </div>
      <!-- 中心孔 -->
      <div class="vinyl-hole"></div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: { type: Number, default: 360 },
  coverImage: { type: String, default: '' },
  title: { type: String, default: '' },
  color: { type: String, default: 'black' },
  spinning: { type: Boolean, default: false }
})

const spinState = computed(() => props.spinning ? 'running' : 'paused')

const labelStyle = computed(() => {
  if (props.coverImage) {
    return {
      backgroundImage: `url(${props.coverImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }
  }
  return {}
})
</script>

<style scoped>
.vinyl-container {
  position: relative;
  flex-shrink: 0;
}

.vinyl-record {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  position: relative;
  animation: vinyl-spin var(--spin-duration) linear infinite;
  animation-play-state: paused;
  will-change: transform;
  box-shadow:
    0 0 0 2px rgba(255, 255, 255, 0.05),
    0 8px 40px rgba(0, 0, 0, 0.5);
}

/* 黑色唱片（默认） */
.vinyl-black {
  background: var(--vinyl-black);
}

/* 红色唱片 */
.vinyl-red {
  background: linear-gradient(135deg, #8b0000 0%, #4a0000 50%, #8b0000 100%);
}

/* 透明唱片 */
.vinyl-clear {
  background: linear-gradient(135deg, rgba(200, 200, 200, 0.15) 0%, rgba(100, 100, 100, 0.1) 50%, rgba(200, 200, 200, 0.15) 100%);
}

/* 蓝色唱片 */
.vinyl-blue {
  background: linear-gradient(135deg, #1a3a5c 0%, #0d1f33 50%, #1a3a5c 100%);
}

/* 沟槽纹理 */
.vinyl-grooves {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background:
    repeating-radial-gradient(
      circle at center,
      transparent 0px,
      transparent 1px,
      rgba(255, 255, 255, 0.03) 1px,
      rgba(255, 255, 255, 0.03) 2px
    );
  /* 外圈边界 */
  mask-image: radial-gradient(
    circle,
    transparent 24%,
    black 25%,
    black 97%,
    transparent 98%
  );
  -webkit-mask-image: radial-gradient(
    circle,
    transparent 24%,
    black 25%,
    black 97%,
    transparent 98%
  );
}

/* 反光效果 */
.vinyl-shine {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    transparent 0%,
    transparent 40%,
    rgba(255, 255, 255, 0.06) 45%,
    rgba(255, 255, 255, 0.02) 50%,
    transparent 55%,
    transparent 100%
  );
  pointer-events: none;
}

/* 中心标签 */
.vinyl-label {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 38%;
  height: 38%;
  border-radius: 50%;
  background-color: var(--bg-elevated);
  overflow: hidden;
  box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.3);
}

.vinyl-label-inner {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15%;
}

.label-title {
  font-family: var(--font-display);
  font-size: 0.75rem;
  color: var(--text-primary);
  text-align: center;
  line-height: 1.3;
  letter-spacing: 1px;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}

/* 中心孔 */
.vinyl-hole {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 5%;
  height: 5%;
  border-radius: 50%;
  background: var(--bg-primary);
  box-shadow: inset 0 0 3px rgba(0, 0, 0, 0.8);
}

@media (max-width: 640px) {
  .label-title {
    font-size: 0.6rem;
  }
}
</style>
