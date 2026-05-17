<template>
  <div class="browse-page">
    <div class="container">
      <h1 class="page-title">浏览音乐</h1>

      <!-- 视图切换 -->
      <div class="view-toggle">
        <button
          class="toggle-btn"
          :class="{ active: viewMode === 'coverflow' }"
          @click="viewMode = 'coverflow'"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <rect x="2" y="6" width="8" height="12" rx="1"/>
            <rect x="14" y="6" width="8" height="12" rx="1"/>
          </svg>
          Cover Flow
        </button>
        <button
          class="toggle-btn"
          :class="{ active: viewMode === 'grid' }"
          @click="viewMode = 'grid'"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <rect x="2" y="2" width="9" height="9" rx="1"/>
            <rect x="13" y="2" width="9" height="9" rx="1"/>
            <rect x="2" y="13" width="9" height="9" rx="1"/>
            <rect x="13" y="13" width="9" height="9" rx="1"/>
          </svg>
          网格
        </button>
      </div>

      <!-- Cover Flow 视图 -->
      <div v-if="viewMode === 'coverflow'" class="coverflow-view">
        <CoverFlow :albums="albums" />
      </div>

      <!-- 网格视图 -->
      <div v-else class="grid-view">
        <div class="albums-grid">
          <router-link
            v-for="album in albums"
            :key="album.id"
            :to="`/post/${album.id}`"
            class="grid-card"
          >
            <div class="grid-cover" :style="getCoverStyle(album)">
            </div>
            <div class="grid-info">
              <p class="grid-title">{{ album.title }}</p>
              <p class="grid-artist" v-if="album.artist">{{ album.artist }}</p>
              <div class="grid-tags">
                <span v-for="tag in album.tags" :key="tag" class="grid-tag">{{ tag }}</span>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CoverFlow from '../components/CoverFlow.vue'
import { albums } from '../data/albums'

const viewMode = ref('coverflow')

function getCoverStyle(album) {
  if (album.coverImage) {
    return { backgroundImage: `url(${album.coverImage})` }
  }
  return { background: 'linear-gradient(135deg, var(--bg-elevated), var(--bg-secondary))' }
}
</script>

<style scoped>
.browse-page {
  padding: var(--space-xl) 0 var(--space-2xl);
}

.page-title {
  text-align: center;
  font-size: 2rem;
  letter-spacing: 6px;
  margin-bottom: var(--space-lg);
}

.view-toggle {
  display: flex;
  justify-content: center;
  gap: var(--space-xs);
  margin-bottom: var(--space-xl);
}

.toggle-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 0.85rem;
  letter-spacing: 1px;
  color: var(--text-secondary);
  border: 1px solid var(--glass-border);
  transition: all 0.3s ease;
}

.toggle-btn:hover {
  color: var(--text-primary);
  border-color: var(--text-secondary);
}

.toggle-btn.active {
  color: var(--accent-gold);
  border-color: var(--accent-gold);
  background: var(--accent-gold-dim);
}

.albums-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
}

.grid-card {
  display: block;
  text-decoration: none;
  color: inherit;
  background: var(--bg-secondary);
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--glass-border);
  transition: all 0.4s ease;
}

.grid-card:hover {
  transform: translateY(-4px);
  border-color: rgba(212, 175, 55, 0.2);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.grid-cover {
  aspect-ratio: 1;
  background-size: cover;
  background-position: center;
  position: relative;
}

.grid-info {
  padding: var(--space-md);
}

.grid-title {
  font-size: 0.95rem;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.grid-artist {
  font-size: 0.8rem;
  color: var(--text-secondary);
  margin-bottom: var(--space-xs);
}

.grid-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.grid-tag {
  font-size: 0.7rem;
  padding: 2px 8px;
  border-radius: 10px;
  background: var(--accent-gold-dim);
  color: var(--accent-gold);
}

@media (max-width: 768px) {
  .albums-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .albums-grid {
    grid-template-columns: 1fr;
  }
}
</style>
