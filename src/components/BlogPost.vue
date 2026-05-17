<template>
  <router-link :to="`/post/${post.id}`" class="blog-card">
    <div class="card-cover">
      <div class="card-cover-bg" :style="coverStyle"></div>
      <div class="card-overlay">
        <div class="card-vinyl-mini">
          <div class="mini-vinyl" :class="'vinyl-' + post.vinylColor">
            <div class="mini-label"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span class="card-date">{{ formatDate(post.date) }}</span>
        <span class="card-tags">
          <span v-for="tag in post.tags.slice(0, 2)" :key="tag" class="tag">{{ tag }}</span>
        </span>
      </div>
      <h3 class="card-title">{{ post.title }}</h3>
      <p class="card-excerpt">{{ post.excerpt }}</p>
    </div>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  post: { type: Object, required: true }
})

const coverStyle = computed(() => {
  if (props.post.coverImage) {
    return { backgroundImage: `url(${props.post.coverImage})` }
  }
  return { background: 'linear-gradient(135deg, var(--bg-elevated), var(--bg-secondary))' }
})

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}
</script>

<style scoped>
.blog-card {
  display: block;
  text-decoration: none;
  color: inherit;
  background: var(--bg-secondary);
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--glass-border);
  transition: all 0.4s ease;
}

.blog-card:hover {
  transform: translateY(-4px);
  border-color: rgba(212, 175, 55, 0.2);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.card-cover {
  position: relative;
  padding-top: 56%;
  overflow: hidden;
}

.card-cover-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transition: transform 0.6s ease;
}

.blog-card:hover .card-cover-bg {
  transform: scale(1.05);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.4));
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: var(--space-sm);
}

.card-vinyl-mini {
  width: 48px;
  height: 48px;
}

.mini-vinyl {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  position: relative;
  background: var(--vinyl-black);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.mini-vinyl.vinyl-red { background: #8b0000; }
.mini-vinyl.vinyl-blue { background: #1a3a5c; }
.mini-vinyl.vinyl-clear { background: rgba(200, 200, 200, 0.2); }

.mini-label {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 36%;
  height: 36%;
  border-radius: 50%;
  background: var(--bg-elevated);
}

.card-body {
  padding: var(--space-md);
}

.card-meta {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-xs);
}

.card-date {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-secondary);
  letter-spacing: 1px;
}

.card-tags {
  display: flex;
  gap: 6px;
}

.tag {
  font-size: 0.7rem;
  padding: 2px 8px;
  border-radius: 10px;
  background: var(--accent-gold-dim);
  color: var(--accent-gold);
  letter-spacing: 0.5px;
}

.card-title {
  font-size: 1.05rem;
  margin-bottom: var(--space-xs);
  line-height: 1.5;
}

.card-excerpt {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
