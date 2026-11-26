<script setup lang="ts">
import MatchedArticles from '../components/MatchedArticles.vue'
defineProps<{ pmids: string[] }>()
</script>

<template>
  <n-space vertical size="large" class="container">
  <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative;width: 710px;margin-left: auto; margin-right: auto;">
    
    <div style="padding-top: 100px;">

      <h1 style="font-size: 3.4em; color:#171C24; line-height: 1.1;">
        Contact us
        <br>
      </h1>

      <n-alert title="Indications" type="info" style="margin-top: 20px;" :bordered="false">
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          <ul>
            <li>The music prescriptions are suitable for patients needing psychological relaxation, emotional regulation, stress relief, or pain management.</li>
            <li>Recommended for patients experiencing anxiety, depression, chronic pain, sleep disorders, or undergoing rehabilitation, where non-pharmacological support is beneficial.</li>
            <li>Useful for preoperative and postoperative patients to help alleviate emotional fluctuations and enhance physical and mental comfort.</li>
            <li>Music prescriptions may aid in improving concentration, suitable for those needing prolonged focus or prone to distraction.</li>
          </ul>
        </n-text>
      </n-alert>

      <n-alert title="Contraindications" type="warning" style="margin-top: 20px;" :bordered="false">
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          <ul>
            <li>Patients with severe psychological or psychiatric conditions, such as acute anxiety attacks, should use music prescriptions cautiously under professional guidance.</li>
            <li>Avoid using music that may cause discomfort for patients sensitive to certain tones, volumes, rhythms, or instrument sounds.</li>
            <li>Music therapy is not suitable for emergency care or major trauma cases. Please prioritize other medical interventions as needed.</li>
            <li>If symptoms such as dizziness or rapid heartbeat occur during use, stop immediately and consult healthcare personnel.</li>
          </ul>
        </n-text>
      </n-alert>

      <n-alert title="Warnings" type="error" style="margin-top: 20px;" :bordered="false">
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          <ul>
            <li>Music therapy cannot replace conventional medical intervention. For conditions requiring medication or surgery, please consult healthcare professionals.</li>
            <li>Music selection should be based on individual needs; do not overuse or force the use of music, as it may lead to overstimulation.</li>
            <li>When listening through headphones, keep the volume at a moderate level to avoid potential harm to hearing.</li>
            <li>Prescription music is for personal use only. Do not substitute it for professional music therapy or recommend it to others who may have different needs.</li>
          </ul>
        </n-text>
      </n-alert>

      <n-alert title="Precautions" type="success" style="margin-top: 20px;" :bordered="false">
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          <ul>
            <li>Listen to music in a quiet and comfortable environment to maximize the therapeutic effects.</li>
            <li>During the session, minimize distractions and adjust the volume according to comfort level.</li>
            <li>If any discomfort occurs, pause the music and take a short break; consult healthcare professionals if needed.</li>
            <li>For special populations (e.g., elderly, children, patients in recovery), it is safer to use music prescriptions with the presence of family members or caregivers.</li>
            <li>Music selection should align with individual preferences and therapeutic goals. Avoid prolonged repetition of the same music to prevent fatigue or anxiety.</li>
          </ul>
        </n-text>
      </n-alert>

      <n-alert title="Disclaimer" type="info" style="margin-top: 20px;" :bordered="false">
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          <ul>
            <li>The music prescriptions provided by this platform are intended as a complementary therapy and should not replace professional medical advice or treatment.</li>
            <li>The platform assumes no responsibility for any health issues arising from improper use of music prescriptions or failure to follow medical instructions.</li>
            <li>Patients are advised to use music prescriptions responsibly under healthcare guidance and consider personal health conditions in determining suitability for music therapy.</li>
          </ul>
        </n-text>
      </n-alert>

      <MatchedArticles :pmids="pmids" />

      <h2>
        Institutes for Systems Genetics, West China Hospital
      </h2>

      <p>
        Address:Institutes for Systems Genetics, D5-A10, Frontiers Science Center for Disease-related Molecular Network, No.2222 Xinchuan Road, Chengdu, Sichuan, China

  E-mail:cmbd_admin@163.com
      </p>

    </div>
  </n-layout-content>
  </n-space>
</template>
