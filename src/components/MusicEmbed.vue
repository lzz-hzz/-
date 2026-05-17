<template>
  <div class="music-embed" :class="platform">
    <iframe
      v-if="platform === 'netease'"
      :src="neteaseSrc"
      frameborder="no"
      border="0"
      marginwidth="0"
      marginheight="0"
      width="100%"
      :height="height"
      allow="autoplay"
    ></iframe>
    <iframe
      v-else-if="platform === 'spotify'"
      :src="spotifySrc"
      width="100%"
      :height="height"
      frameBorder="0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
    ></iframe>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  platform: { type: String, default: 'netease' },
  songId: { type: String, required: true },
  type: { type: Number, default: 2 },
  height: { type: Number, default: 86 }
})

const neteaseSrc = computed(() =>
  `//music.163.com/outchain/player?type=${props.type}&id=${props.songId}&auto=0&height=${props.height - 20}`
)

const spotifySrc = computed(() =>
  `https://open.spotify.com/embed/track/${props.songId}?theme=0`
)
</script>

<style scoped>
.music-embed {
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-secondary);
  border: 1px solid var(--glass-border);
}

.music-embed iframe {
  display: block;
}

.music-embed.netease iframe {
  background: #2c2c2c;
}
</style>
