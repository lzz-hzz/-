<template>
  <footer class="footer">
    <div class="footer-inner container">
      <div class="footer-brand">
        <svg class="footer-icon" viewBox="0 0 32 32" width="20" height="20">
          <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="16" cy="16" r="3" fill="currentColor" opacity="0.8"/>
        </svg>
        <span>黑胶博客</span>
      </div>
      <p class="footer-copy">在数字世界里，找回聆听的仪式感</p>
      <div class="footer-links">
        <a href="https://music.163.com" target="_blank" rel="noopener">网易云音乐</a>
        <span class="dot">·</span>
        <a href="https://open.spotify.com" target="_blank" rel="noopener">Spotify</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: auto;
  padding: var(--space-xl) 0 var(--space-lg);
  border-top: 1px solid var(--glass-border);
  text-align: center;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-display);
  font-size: 0.95rem;
  letter-spacing: 2px;
  color: var(--text-secondary);
}

.footer-icon {
  color: var(--accent-gold);
  opacity: 0.6;
}

.footer-copy {
  font-size: 0.85rem;
  color: var(--text-secondary);
  opacity: 0.6;
}

.footer-links {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.footer-links a {
  color: var(--text-secondary);
  transition: color 0.3s ease;
}

.footer-links a:hover {
  color: var(--accent-gold);
}

.dot {
  opacity: 0.4;
}
</style>
