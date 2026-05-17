<template>
  <div class="about-page">
    <div class="container">
      <!-- 头部 -->
      <header class="about-header">
        <div class="avatar">
          <img src="/avatar.jpg" alt="阿福" class="avatar-img" />
        </div>
        <h1 class="about-name">阿福</h1>
        <p class="about-role">智能机器人专业 · 大二学生</p>
        <p class="about-bio">
          喜欢音乐、代码和机械。用这个博客记录那些打动我的旋律和故事。
        </p>
      </header>

      <!-- 关于网站 -->
      <section class="about-section">
        <h2 class="section-title">关于这个网站</h2>
        <div class="about-content">
          <p>
            这是一个个人音乐分享博客，灵感来自谜底黑胶（MD Vinyl）App 的设计。
            我想在数字世界里，找回聆听实体唱片的那种仪式感。
          </p>
          <p>
            这里没有算法推荐，没有社交功能，只有我喜欢的音乐和想说的话。
            每篇文章都配有一首歌，建议戴上耳机，边听边看。
          </p>
          <p>
            网站使用 Vue 3 构建，所有视觉效果都是纯 CSS 手写。
            唱片的沟槽、唱臂的旋转、页面的过渡——每一处细节都致敬了黑胶唱片的美学。
          </p>
        </div>
      </section>

      <!-- 我的设备 -->
      <section class="about-section">
        <h2 class="section-title">听歌设备</h2>
        <div class="equipment-grid">
          <div class="equipment-card">
            <div class="eq-icon">🎧</div>
            <h3>耳机</h3>
            <p>Sony WH-1000XM5</p>
          </div>
          <div class="equipment-card">
            <div class="eq-icon">💿</div>
            <h3>播放器</h3>
            <p>网易云音乐 + Spotify</p>
          </div>
          <div class="equipment-card">
            <div class="eq-icon">📻</div>
            <h3>音箱</h3>
            <p>HomePod mini</p>
          </div>
        </div>
      </section>

      <!-- 联系 -->
      <section class="about-section">
        <h2 class="section-title">找到我</h2>
        <div class="social-links">
          <a href="https://music.163.com" target="_blank" rel="noopener" class="social-link">
            网易云音乐
          </a>
          <a href="https://github.com" target="_blank" rel="noopener" class="social-link">
            GitHub
          </a>
          <a href="https://space.bilibili.com" target="_blank" rel="noopener" class="social-link">
            Bilibili
          </a>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  padding: var(--space-xl) 0 var(--space-2xl);
}

.about-header {
  text-align: center;
  margin-bottom: var(--space-2xl);
}

.avatar {
  margin-bottom: var(--space-md);
}

.avatar-img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--accent-gold);
}

.about-name {
  font-size: 2rem;
  letter-spacing: 6px;
  margin-bottom: var(--space-xs);
}

.about-role {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-secondary);
  letter-spacing: 2px;
  margin-bottom: var(--space-md);
}

.about-bio {
  font-size: 1.05rem;
  color: var(--text-secondary);
  max-width: 500px;
  margin: 0 auto;
  line-height: 1.8;
}

.about-section {
  margin-bottom: var(--space-xl);
}

.section-title {
  font-size: 1.3rem;
  letter-spacing: 4px;
  margin-bottom: var(--space-lg);
  text-align: center;
  color: var(--text-primary);
}

.about-content {
  max-width: 600px;
  margin: 0 auto;
}

.about-content p {
  font-size: 1rem;
  line-height: 2;
  color: var(--text-secondary);
  margin-bottom: var(--space-md);
}

.equipment-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-md);
  max-width: 600px;
  margin: 0 auto;
}

.equipment-card {
  text-align: center;
  padding: var(--space-lg) var(--space-md);
  background: var(--bg-secondary);
  border-radius: 16px;
  border: 1px solid var(--glass-border);
}

.eq-icon {
  font-size: 2rem;
  margin-bottom: var(--space-sm);
}

.equipment-card h3 {
  font-size: 0.95rem;
  letter-spacing: 2px;
  margin-bottom: 6px;
}

.equipment-card p {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.social-links {
  display: flex;
  justify-content: center;
  gap: var(--space-md);
  flex-wrap: wrap;
}

.social-link {
  padding: 10px 28px;
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  font-size: 0.9rem;
  letter-spacing: 1px;
  color: var(--text-primary);
  transition: all 0.3s ease;
}

.social-link:hover {
  border-color: var(--accent-gold);
  color: var(--accent-gold);
  box-shadow: 0 0 20px var(--accent-gold-dim);
}

@media (max-width: 640px) {
  .about-name {
    font-size: 1.5rem;
  }

  .equipment-grid {
    grid-template-columns: 1fr;
    max-width: 300px;
  }
}
</style>
