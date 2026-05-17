<template>
  <div class="post-detail" v-if="post">
    <div class="container">
      <!-- 头部：封面 + 信息 -->
      <header class="post-header">
        <div class="post-cover">
          <div class="cover-bg" :style="coverStyle">
          </div>
        </div>
        <div class="post-info">
          <div class="post-meta">
            <span class="meta-date">{{ post.date }}</span>
            <span v-for="tag in post.tags" :key="tag" class="meta-tag">{{ tag }}</span>
          </div>
          <h1 class="post-title">{{ post.title }}</h1>
          <p class="post-artist" v-if="post.artist">
            {{ post.artist }} - {{ post.albumName }}
          </p>
          <p class="post-excerpt">{{ post.excerpt }}</p>
        </div>
      </header>

      <!-- 播放器 -->
      <section class="post-player">
        <VinylPlayer
          :cover-image="post.coverImage"
          :title="post.albumName || post.title"
          :artist="post.artist"
          :vinyl-color="post.vinylColor"
          :audio-src="post.audioSrc"
          :album-id="post.id"
          compact
        />
      </section>

      <!-- 正文 -->
      <article class="post-content" v-html="post.content"></article>

      <!-- 导航 -->
      <nav class="post-nav">
        <router-link v-if="prevPost" :to="`/post/${prevPost.id}`" class="nav-link prev">
          <span class="nav-label">上一篇</span>
          <span class="nav-title">{{ prevPost.title }}</span>
        </router-link>
        <router-link v-if="nextPost" :to="`/post/${nextPost.id}`" class="nav-link next">
          <span class="nav-label">下一篇</span>
          <span class="nav-title">{{ nextPost.title }}</span>
        </router-link>
      </nav>
    </div>
  </div>
  <div v-else class="not-found container">
    <p>文章不存在</p>
    <router-link to="/">返回首页</router-link>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import VinylPlayer from '../components/VinylPlayer.vue'
import { albums, getAlbumById } from '../data/albums'

const route = useRoute()

const post = computed(() => getAlbumById(route.params.id))

const postIndex = computed(() => albums.findIndex(a => a.id === Number(route.params.id)))

const prevPost = computed(() => {
  const idx = postIndex.value
  return idx > 0 ? albums[idx - 1] : null
})

const nextPost = computed(() => {
  const idx = postIndex.value
  return idx < albums.length - 1 ? albums[idx + 1] : null
})

const coverStyle = computed(() => {
  if (post.value?.coverImage) {
    return { backgroundImage: `url(${post.value.coverImage})` }
  }
  return { background: 'linear-gradient(135deg, var(--bg-elevated), var(--bg-secondary))' }
})
</script>

<style scoped>
.post-detail {
  padding: var(--space-xl) 0;
}

.post-header {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-xl);
  align-items: center;
  margin-bottom: var(--space-xl);
}

.post-cover {
  position: relative;
}

.cover-bg {
  aspect-ratio: 1;
  border-radius: 16px;
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  border: 1px solid var(--glass-border);
}

.post-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.post-meta {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  flex-wrap: wrap;
}

.meta-date {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-secondary);
  letter-spacing: 1px;
}

.meta-tag {
  font-size: 0.75rem;
  padding: 3px 10px;
  border-radius: 10px;
  background: var(--accent-gold-dim);
  color: var(--accent-gold);
}

.post-title {
  font-size: 2rem;
  line-height: 1.3;
}

.post-artist {
  font-size: 1rem;
  color: var(--accent-warm);
}

.post-excerpt {
  font-size: 1rem;
  color: var(--text-secondary);
  line-height: 1.8;
}

.post-player {
  display: flex;
  justify-content: center;
  margin-bottom: var(--space-lg);
}

.post-content {
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.05rem;
  line-height: 2;
  color: var(--text-primary);
}

.post-content :deep(p) {
  margin-bottom: var(--space-md);
}

.post-nav {
  display: flex;
  justify-content: space-between;
  gap: var(--space-md);
  margin-top: var(--space-2xl);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--glass-border);
}

.nav-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-decoration: none;
  max-width: 45%;
}

.nav-link.next {
  text-align: right;
  margin-left: auto;
}

.nav-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-secondary);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.nav-title {
  font-family: var(--font-display);
  font-size: 0.95rem;
  color: var(--text-primary);
  transition: color 0.3s ease;
}

.nav-link:hover .nav-title {
  color: var(--accent-gold);
}

.not-found {
  padding: var(--space-2xl) 0;
  text-align: center;
}

.not-found p {
  font-size: 1.2rem;
  color: var(--text-secondary);
  margin-bottom: var(--space-md);
}

@media (max-width: 768px) {
  .post-header {
    grid-template-columns: 1fr;
    gap: var(--space-lg);
  }

  .cover-bg {
    max-width: 300px;
    margin: 0 auto;
  }

  .post-title {
    font-size: 1.5rem;
  }

  .post-nav {
    flex-direction: column;
  }

  .nav-link {
    max-width: 100%;
  }

  .nav-link.next {
    text-align: left;
  }
}
</style>
