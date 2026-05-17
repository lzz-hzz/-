<template>
  <div class="coverflow-wrapper">
    <div class="coverflow-track" ref="trackRef" @scroll="onScroll">
      <div
        v-for="(album, index) in albums"
        :key="album.id"
        class="coverflow-item"
        :style="getItemStyle(index)"
        @click="$router.push(`/post/${album.id}`)"
      >
        <div class="coverflow-cover" :style="getCoverStyle(album)">
        </div>
        <div class="coverflow-info">
          <p class="coverflow-title">{{ album.title }}</p>
          <p class="coverflow-artist" v-if="album.artist">{{ album.artist }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  albums: { type: Array, required: true }
})

const trackRef = ref(null)
const scrollLeft = ref(0)
const trackWidth = ref(0)
const itemWidth = 240
const gap = 24

const activeIndex = computed(() => {
  if (!trackRef.value) return 0
  const center = scrollLeft.value + trackWidth.value / 2
  const idx = Math.round((center - itemWidth / 2) / (itemWidth + gap))
  return Math.max(0, Math.min(idx, props.albums.length - 1))
})

function onScroll() {
  if (trackRef.value) {
    scrollLeft.value = trackRef.value.scrollLeft
  }
}

function getItemStyle(index) {
  const distance = Math.abs(index - activeIndex.value)
  const isLeft = index < activeIndex.value
  const isRight = index > activeIndex.value
  const rotateY = isRight ? -35 : 35
  const scale = Math.max(0.7, 1 - distance * 0.12)
  const opacity = Math.max(0.4, 1 - distance * 0.25)

  return {
    transform: `rotateY(${rotateY}deg) scale(${scale})`,
    zIndex: 10 - distance,
    opacity
  }
}

function getCoverStyle(album) {
  if (album.coverImage) {
    return { backgroundImage: `url(${album.coverImage})` }
  }
  return { background: 'linear-gradient(135deg, var(--bg-elevated), var(--bg-secondary))' }
}

function handleResize() {
  if (trackRef.value) {
    trackWidth.value = trackRef.value.clientWidth
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.coverflow-wrapper {
  position: relative;
  padding: var(--space-lg) 0;
}

.coverflow-track {
  display: flex;
  gap: 24px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  perspective: 1000px;
  padding: var(--space-md) calc(50% - 120px);
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.coverflow-track::-webkit-scrollbar {
  display: none;
}

.coverflow-item {
  flex: 0 0 240px;
  scroll-snap-align: center;
  transform-style: preserve-3d;
  transition: transform 0.5s ease, opacity 0.5s ease;
  cursor: pointer;
}

.coverflow-item:hover {
  transform: scale(1.15) rotateY(0deg) !important;
}

.coverflow-cover {
  width: 240px;
  height: 240px;
  border-radius: 12px;
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  border: 1px solid var(--glass-border);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.coverflow-info {
  text-align: center;
  margin-top: var(--space-sm);
}

.coverflow-title {
  font-size: 0.85rem;
  color: var(--text-primary);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.coverflow-artist {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: 4px;
}

@media (max-width: 640px) {
  .coverflow-item {
    flex: 0 0 180px;
  }

  .coverflow-cover {
    width: 180px;
    height: 180px;
  }

  .coverflow-track {
    padding: var(--space-sm) calc(50% - 90px);
  }
}
</style>
