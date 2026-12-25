<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { loadIndexes, matchArticles, type Article, type Indexes } from '../digitalTool'

const router = useRouter()
const indexes = ref<Indexes>({})
const articles = ref<Article[]>([])
const loading = ref(true)
const failed = ref(false)
const steps = reactive({ MP: 0, MTCT: 0 })
const selections = reactive<Record<'MP' | 'MTCT', Record<string, string[]>>>({ MP: {}, MTCT: {} })
const labels: Record<string, string> = {
  country: 'Country / Region', primary: 'Disease Primary Category', disease: 'Disease Subcategory',
  stage: 'Disease Stage / Grade', setting: 'Intervention Setting', intervention_type: 'Intervention Type',
  conventional_therapy: 'Combination Therapy Type', theme: 'Intervention Theme', intensity: 'Intensity',
  genre: 'Music Genre', strategy: 'Music Selection Strategy', duration: 'Session Duration',
  frequency: 'Session Frequency', total_duration: 'Study Period', timing: 'Timing of Intervention',
  provider: 'Provider / Platform', instrument: 'Instrument', tech_type: 'Technique Type',
}
const sections = {
  MP: [
    ['country'], ['primary', 'disease', 'stage'], ['setting', 'intervention_type', 'conventional_therapy'],
    ['theme', 'intensity', 'genre', 'strategy'],
  ],
  MTCT: [
    ['primary', 'disease', 'stage', 'country'], ['setting', 'theme', 'intervention_type', 'conventional_therapy'],
    ['duration', 'frequency', 'intensity', 'total_duration', 'timing', 'provider'],
    ['strategy', 'genre', 'instrument', 'tech_type'],
  ],
}
const options = computed(() => Object.fromEntries(Object.entries(indexes.value).map(([key, index]) =>
  [key, Object.keys(index).sort((a, b) => a.localeCompare(b)).map(value => ({ label: value, value }))],
)))
async function load() {
  failed.value = false
  loading.value = true
  try {
    const data = await loadIndexes()
    indexes.value = data.indexes
    articles.value = data.articles
  }
  catch { failed.value = true }
  finally { loading.value = false }
}
onMounted(load)
function submit(system: 'MP' | 'MTCT') {
  const matches = matchArticles(indexes.value, articles.value, selections[system])
  router.push({ path: system === 'MP' ? '/dtool_detail' : '/dtool_detail2', query: { pmids: matches.join(',') } })
}
</script>

<template>
    <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative; width: 710px; margin-left: auto; margin-right: auto;">
      <div style="padding-top: 100px;">

        <h1 style="font-size: 3em; color:#171C24; line-height: 1.1;">
            Recommendation System
          <br>
        </h1>

        <n-divider />
        <div v-if="failed" role="alert">Unable to load filters. <n-button text @click="load">Retry</n-button></div>

        <n-tabs
        type="bar"
        animated
        style="text-align: left"
        justify-content="space-between"
        tab-style="color: #92BAFF;font-weight: bold;text-align: center;"
        >

          <n-tab-pane name="System1" tab="Music Prescription Recommendation System" >
            <n-alert title="For patients" type="success" style="margin-top: 20px;" :bordered="false">
              <span style="margin-top: 20px;">
                <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
                The Music Prescription Recommendation System is a music therapy tool specifically designed for patients, helping them receive personalized music therapy recommendations based on their health condition and treatment needs. Through an easy-to-use interface, patients can receive tailored music therapy prescriptions according to their medical conditions, emotional states, and more, assisting in improving both mental and physical health.
                </n-text>
              </span>
            </n-alert>
          <h2 style="margin-top: 30px;">Music Prescription Recommendation System</h2>
          <n-tabs justify-content="space-evenly" type="line" animated v-model:value="steps.MP">
            <n-tab-pane v-for="(fields, step) in sections.MP" :key="step" :name="step" :tab="'Step' + (step + 1)">
              <p>{{ ['Baseline information', 'Disease information', 'Intervention information', 'Music preferences'][step] }}</p>
              <n-form>
                <n-form-item v-for="field in fields" :key="field" :label="labels[field]" label-style="font-weight: bold;">
                  <n-select v-model:value="selections.MP[field]" :options="options[field] || []" :disabled="loading || failed" multiple filterable clearable />
                </n-form-item>
              </n-form>
              <n-button v-if="step < 3" type="primary" block secondary strong @click="steps.MP = step + 1">Next</n-button>
              <n-button v-else type="primary" block secondary strong :disabled="loading || failed" @click="submit('MP')">Submit</n-button>
            </n-tab-pane>
          </n-tabs>

          </n-tab-pane>

          <n-tab-pane name="System2" tab="Music Therapy Clinical Trial Design System">

          <n-alert title="For doctors, nurses, researchers, and patients" type="success" style="margin-top: 20px;" :bordered="false">
            <span style="margin-top: 20px;">
              <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
              The Music Therapy Clinical Trial Design System is a tool designed for medical professionals, researchers, and patients, aimed at supporting the design of clinical trials. It helps doctors and researchers create and optimize music therapy clinical trials, ensuring the scientific validity of the trial design and the appropriateness of patient participation. At the same time, patients can also use this system to understand the design logic and treatment options related to clinical trials.
              </n-text>
            </span>
          </n-alert>

        <h2 style="margin-top: 30px;">Music Therapy Clinical Trial Design System</h2>
        <n-tabs justify-content="space-evenly" type="line" animated v-model:value="steps.MTCT">
            <n-tab-pane v-for="(fields, step) in sections.MTCT" :key="step" :name="step" :tab="'Step' + (step + 1)">
              <p>{{ ['Study population', 'Intervention information', 'Session information', 'Music selection'][step] }}</p>
              <n-form>
                <n-form-item v-for="field in fields" :key="field" :label="labels[field]" label-style="font-weight: bold;">
                  <n-select v-model:value="selections.MTCT[field]" :options="options[field] || []" :disabled="loading || failed" multiple filterable clearable />
                </n-form-item>
              </n-form>
              <n-button v-if="step < 3" type="primary" block secondary strong @click="steps.MTCT = step + 1">Next</n-button>
              <n-button v-else type="primary" block secondary strong :disabled="loading || failed" @click="submit('MTCT')">Submit</n-button>
            </n-tab-pane>
          </n-tabs>

          </n-tab-pane>
        </n-tabs>

        <n-divider />

        <h2>Institutes for Systems Genetics, West China Hospital</h2>
        <p style="font-size: 1.2em; line-height: 1.6;">
          Address: Institutes for Systems Genetics, D5-A10, Frontiers Science Center for Disease-related Molecular Network, No.2222 Xinchuan Road, Chengdu, Sichuan, China
          <br>
          E-mail: cmbd_admin@163.com
        </p>

      </div>
    </n-layout-content>
  </template>

<style scoped>
h2{
  font-size: 24px;
  margin-bottom: 0px;
  margin-top: 60px;
  letter-spacing: -0.03em;
}

p{
  color: #3c4b62;
  font-size: 14px;
  line-height: 28px;
  margin-top: 10px;
  letter-spacing: 0px;
}

.lead{
  font-size: 18px;
  line-height: 32px;
  font-weight: 500;
  margin-bottom: 0px;
  /* margin-top: 40px; */
  line-height: 2;
  color: #647080;
}

a {
  color: #3880FF;
  text-decoration: none;
  transition:border-color 0.3s;
  border-bottom:1px solid transparent;
}

.footnote{
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  background-color: #f1f6fe;
}

.button-container {
  display: flex;
  justify-content: center; /* Center the buttons by default */
  margin-top: 20px; /* Add some space above the buttons if needed */
  gap: 20px; /* Add space between buttons */
}

.n-form-item {
  margin-top: 15px;

}

</style>
