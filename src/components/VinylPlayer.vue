<template>
  <div class="vinyl-player">
    <!-- 背景光晕 -->
    <div class="player-glow" :class="{ active: isActive && player.isPlaying }"></div>

    <div class="player-vinyl-area">
      <Tonearm :is-playing="isActive && player.isPlaying" />
      <VinylRecord
        :size="vinylSize"
        :cover-image="coverImage"
        :title="title"
        :color="vinylColor"
        :spinning="isActive && player.isPlaying"
        @click="handlePlay"
      />
    </div>

    <div class="player-controls">
      <button class="play-btn" @click="handlePlay">
        <svg v-if="!(isActive && player.isPlaying)" viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <polygon points="6,3 20,12 6,21"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <rect x="5" y="3" width="5" height="18"/>
          <rect x="14" y="3" width="5" height="18"/>
        </svg>
      </button>
      <div class="track-info" v-if="title">
        <p class="track-title">{{ title }}</p>
        <p class="track-artist" v-if="artist">{{ artist }}</p>
      </div>
    </div>

    <!-- 进度条 -->
    <div class="progress-bar" v-if="isActive && player.duration > 0" @click="handleSeek">
      <div class="progress-fill" :style="{ width: player.progress + '%' }"></div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { usePlayerStore } from '../stores/player'
import VinylRecord from './VinylRecord.vue'
import Tonearm from './Tonearm.vue'

const props = defineProps({
  coverImage: { type: String, default: '' },
  title: { type: String, default: '' },
  artist: { type: String, default: '' },
  vinylColor: { type: String, default: 'black' },
  compact: { type: Boolean, default: false },
  audioSrc: { type: String, default: '' },
  albumId: { type: [String, Number], default: null }
})

const player = usePlayerStore()
const windowWidth = ref(1200)

const isActive = computed(() => player.currentAlbumId === props.albumId)

function handlePlay() {
  if (props.audioSrc) {
    player.togglePlay(props.audioSrc, props.title, props.albumId)
  }
}

function handleSeek(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const percent = (e.clientX - rect.left) / rect.width
  player.seek(percent * player.duration)
}

function handleResize() {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  windowWidth.value = window.innerWidth
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

const vinylSize = computed(() => {
  if (props.compact) return 200
  return windowWidth.value < 640 ? 260 : 360
})
</script>

<style scoped>
.vinyl-player {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-lg);
  position: relative;
}

.player-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -55%);
  width: 140%;
  height: 140%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    var(--accent-gold-dim) 0%,
    transparent 70%
  );
  opacity: 0;
  transition: opacity 1s ease;
  pointer-events: none;
}

.player-glow.active {
  opacity: 1;
  animation: glow-pulse 4s ease-in-out infinite;
}

.player-vinyl-area {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.player-controls {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.play-btn {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1px solid var(--glass-border);
  background: var(--glass-bg);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.play-btn:hover {
  border-color: var(--accent-gold);
  color: var(--accent-gold);
  box-shadow: 0 0 20px var(--accent-gold-dim);
}

.play-btn svg {
  margin-left: 2px;
}

.track-info {
  text-align: left;
}

.track-title {
  font-family: var(--font-display);
  font-size: 1rem;
  letter-spacing: 1px;
  color: var(--text-primary);
}

.track-artist {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-top: 2px;
}

.progress-bar {
  width: 100%;
  max-width: 320px;
  height: 3px;
  background: var(--bg-elevated);
  border-radius: 2px;
  cursor: pointer;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--accent-gold);
  border-radius: 2px;
  transition: width 0.1s linear;
}
</style>
