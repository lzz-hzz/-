<template>
  <div class="tonearm-wrapper" :class="{ playing: isPlaying }">
    <svg
      class="tonearm-svg"
      viewBox="0 0 120 300"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- 支点底座 -->
      <circle cx="100" cy="28" r="16" fill="#2a2a2a" stroke="#3a3a3a" stroke-width="1"/>
      <circle cx="100" cy="28" r="8" fill="#1a1a1a" stroke="#333" stroke-width="0.5"/>

      <!-- 唱臂主体 -->
      <line x1="96" y1="40" x2="30" y2="220" stroke="#888" stroke-width="3" stroke-linecap="round"/>
      <line x1="96" y1="40" x2="30" y2="220" stroke="#aaa" stroke-width="1.5" stroke-linecap="round" opacity="0.3"/>

      <!-- 唱头 -->
      <rect x="22" y="215" width="16" height="40" rx="3" fill="#555" stroke="#666" stroke-width="0.5"/>
      <line x1="30" y1="255" x2="30" y2="268" stroke="#888" stroke-width="2" stroke-linecap="round"/>
      <!-- 唱针 -->
      <circle cx="30" cy="270" r="2" fill="#d4af37"/>

      <!-- 配重 -->
      <circle cx="104" cy="16" r="10" fill="#333" stroke="#444" stroke-width="0.5"/>
    </svg>
  </div>
</template>

<script setup>
defineProps({
  isPlaying: { type: Boolean, default: false }
})
</script>

<style scoped>
.tonearm-wrapper {
  position: absolute;
  top: -5%;
  right: -2%;
  width: 30%;
  z-index: 10;
  transform-origin: 83% 9%;
  transform: rotate(-25deg);
  transition: transform var(--tonearm-duration) var(--tonearm-easing);
  filter: drop-shadow(2px 4px 8px rgba(0, 0, 0, 0.4));
  pointer-events: none;
}

.tonearm-wrapper.playing {
  transform: rotate(-5deg);
}

.tonearm-svg {
  width: 100%;
  height: auto;
}

@media (max-width: 640px) {
  .tonearm-wrapper {
    display: none;
  }
}
</style>
