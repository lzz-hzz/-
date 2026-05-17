import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const usePlayerStore = defineStore('player', () => {
  const isPlaying = ref(false)
  const currentTrack = ref(null)
  const currentAlbumId = ref(null)
  const currentTime = ref(0)
  const duration = ref(0)

  let audioEl = null

  function getAudio() {
    if (!audioEl) {
      audioEl = new Audio()
      audioEl.addEventListener('timeupdate', () => {
        currentTime.value = audioEl.currentTime
      })
      audioEl.addEventListener('loadedmetadata', () => {
        duration.value = audioEl.duration
      })
      audioEl.addEventListener('ended', () => {
        isPlaying.value = false
      })
      audioEl.addEventListener('pause', () => {
        isPlaying.value = false
      })
      audioEl.addEventListener('play', () => {
        isPlaying.value = true
      })
    }
    return audioEl
  }

  function loadAndPlay(src, track, albumId) {
    const audio = getAudio()

    // 如果切换了歌曲，重新加载
    if (currentAlbumId.value !== albumId) {
      audio.src = src
      currentTrack.value = track
      currentAlbumId.value = albumId
    }

    audio.play().catch(() => {
      // 自动播放被浏览器阻止，需要用户交互
      isPlaying.value = false
    })
  }

  function togglePlay(src, track, albumId) {
    const audio = getAudio()

    if (isPlaying.value && currentAlbumId.value === albumId) {
      // 暂停当前歌曲
      audio.pause()
    } else if (!isPlaying.value && currentAlbumId.value === albumId && audio.src) {
      // 恢复播放
      audio.play().catch(() => {})
    } else if (src) {
      // 播放新歌曲
      loadAndPlay(src, track, albumId)
    }
  }

  function pause() {
    if (audioEl) {
      audioEl.pause()
    }
  }

  function seek(time) {
    if (audioEl) {
      audioEl.currentTime = time
    }
  }

  const spinState = computed(() => isPlaying.value ? 'running' : 'paused')

  const progress = computed(() => {
    if (duration.value === 0) return 0
    return (currentTime.value / duration.value) * 100
  })

  return {
    isPlaying,
    currentTrack,
    currentAlbumId,
    currentTime,
    duration,
    progress,
    spinState,
    loadAndPlay,
    togglePlay,
    pause,
    seek
  }
})
