<template>
  <div class="home-page">
    <!-- Hero 区域 -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">黑胶博客</h1>
        <p class="hero-subtitle">在数字世界里，找回聆听的仪式感</p>
        <VinylPlayer
          :cover-image="heroAlbum.coverImage"
          :title="heroAlbum.albumName || heroAlbum.title"
          :artist="heroAlbum.artist"
          :vinyl-color="heroAlbum.vinylColor"
          :audio-src="heroAlbum.audioSrc"
          :album-id="heroAlbum.id"
        />
      </div>
    </section>

    <!-- 精选博文 -->
    <section class="featured container">
      <h2 class="section-title">精选文章</h2>
      <div class="posts-grid">
        <BlogPost
          v-for="post in featuredPosts"
          :key="post.id"
          :post="post"
        />
      </div>
    </section>

    <!-- 迷你 Cover Flow -->
    <section class="recent-albums container">
      <h2 class="section-title">最近分享</h2>
      <div class="album-scroll">
        <router-link
          v-for="album in albums"
          :key="album.id"
          :to="`/post/${album.id}`"
          class="album-scroll-item"
        >
          <div class="album-scroll-cover" :style="albumCoverStyle(album)">
          </div>
          <p class="album-scroll-title">{{ album.title }}</p>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import VinylPlayer from '../components/VinylPlayer.vue'
import BlogPost from '../components/BlogPost.vue'
import { albums, getFeaturedAlbums } from '../data/albums'

const featuredPosts = getFeaturedAlbums(3)
const heroAlbum = albums[Math.floor(Math.random() * albums.length)]

function albumCoverStyle(album) {
  if (album.coverImage) {
    return { backgroundImage: `url(${album.coverImage})` }
  }
  return { background: 'linear-gradient(135deg, var(--bg-elevated), var(--bg-secondary))' }
}
</script>

<style scoped>
.hero {
  min-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    var(--accent-gold-dim) 0%,
    transparent 70%
  );
  pointer-events: none;
}

.hero-content {
  text-align: center;
  position: relative;
  z-index: 1;
}

.hero-title {
  font-size: 3rem;
  letter-spacing: 8px;
  margin-bottom: var(--space-sm);
  color: var(--text-primary);
}

.hero-subtitle {
  font-size: 1rem;
  color: var(--text-secondary);
  letter-spacing: 4px;
  margin-bottom: var(--space-xl);
}

.featured {
  padding: var(--space-2xl) var(--space-md);
}

.section-title {
  font-size: 1.4rem;
  letter-spacing: 4px;
  margin-bottom: var(--space-lg);
  color: var(--text-primary);
  text-align: center;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
}

.recent-albums {
  padding: var(--space-xl) var(--space-md) var(--space-2xl);
}

.album-scroll {
  display: flex;
  gap: var(--space-md);
  overflow-x: auto;
  padding-bottom: var(--space-sm);
  scroll-snap-type: x mandatory;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.album-scroll::-webkit-scrollbar {
  display: none;
}

.album-scroll-item {
  flex: 0 0 160px;
  text-align: center;
  text-decoration: none;
  color: inherit;
  scroll-snap-align: start;
  transition: transform 0.3s ease;
}

.album-scroll-item:hover {
  transform: translateY(-4px);
}

.album-scroll-cover {
  width: 160px;
  height: 160px;
  border-radius: 12px;
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  margin-bottom: var(--space-xs);
  border: 1px solid var(--glass-border);
}

.album-scroll-title {
  font-size: 0.8rem;
  color: var(--text-secondary);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
    letter-spacing: 4px;
  }

  .posts-grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .posts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
