<script setup lang="ts">
import { nextTick, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import HomeLinks from '../components/DT_MusicTherapyResources.vue'

const route = useRoute()
async function scrollToBasics() {
  if (route.hash === '#basics') {
    await nextTick()
    document.getElementById('basics')?.scrollIntoView()
  }
}

onMounted(scrollToBasics)
watch(() => route.hash, scrollToBasics)
</script>

<template>
  <main class="home">
    <header class="intro">
      <h1 style="font-size: 3.4em; text-align: center; color:#171C24; line-height: 1.1;">
        Knowledge base.
        <br>
        <span style="color:#647080;">
          For
          <n-gradient-text
          type="info"
          style="font-size: 1em; font-weight: bold;"
          :gradient="{
            deg: 45,
            from: 'rgba(6,147,227,1)',
            to: 'rgb(155,81,224)'
          }">
            music therapy
          </n-gradient-text>
        </span>
      </h1>
      <p class="lead">The Music Therapy Data Platform (MTDP) aims to bridge the fragmented "literature islands" of music therapy by creating a centralized, comprehensive data platform. This platform will serve as a robust knowledge base to empower interpretable AI, deliver personalized and adaptive music prescriptions tailored to individual patient needs, and support doctors and researchers in designing, evaluating, and refining music therapy experiments with precision and innovation.</p>
      <div class="actions">
        <n-button strong type="primary" size="large" color="#575af6" @click="$router.push('/browse')">Browse MTDP</n-button>
        <n-button strong type="primary" size="large" color="#ecebfc" text-color="#4539ea" @click="$router.push('/digital_tool/writing-header')">Learn more</n-button>
      </div>
    </header>
    <HomeLinks />
  </main>
</template>

<style scoped>
.home { max-width: 1200px; margin: 0 auto; padding: 24px; }
.intro { max-width: 720px; margin: 0 auto; padding-top: 100px; text-align: center; }
h1 { font-weight: 700; letter-spacing: -0.03em; }
.lead { margin: 40px auto 30px; color: #666; font-size: 18px; line-height: 1.8; }
.actions { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; }
.actions .n-button { font-weight: bold; }
@media (max-width: 640px) {
  .home { padding: 12px; }
  .intro { padding-top: 48px; }
}
</style>
