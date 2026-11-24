<script setup lang="ts">


</script>

<template>
<n-space vertical size="large" class="container">

<n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative;width: 710px;margin-left: auto; margin-right: auto;">
  
  <div style="padding-top: 100px;">


    <h1 style="font-size: 3.4em; color:#171C24; line-height: 1.1;">
      Music Preference Assessment Questionnaire
      <br>
    </h1>

    <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
    <n-alert title="Important Notice Regarding Self-Assessment" type="success" style="margin-top: 20px;" :bordered="false">
      <span style="margin-top: 20px;">
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
        While self-assessments can be a useful tool for gaining insights into your own well-being, they are not a substitute for professional medical advice. If you find that any of your responses suggest the presence of tendencies or symptoms that concern you, it is crucial to take these signs seriously. We strongly encourage you to seek medical attention or consult with a qualified healthcare professional immediately. Early intervention can make a significant difference in managing potential health issues.
        </n-text>
      </span>
      <br>
      <span style="margin-top: 20px;">
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
        Your health and well-being are our top priorities. Please do not hesitate to reach out to a healthcare provider if you have any concerns.
        </n-text>
      </span>
    </n-alert>


    <n-alert title="Music Preference Questionnaire" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li>
                <a href="#" target="_blank">Music Preference Questionnaire (MPQ)</a>
                <p>Developed by Rentfrow and Gosling in 2003, MPQ is an early tool for studying the relationship between music preferences and personality. It evaluates the subject's preference for different music genres (such as classical, rock, pop, etc.) to understand their personality traits.</p>
            </li>
            <li>
                <a href="#" target="_blank">Music Preference Dimensions</a>
                <p>In their 2003 study, Rentfrow and Gosling further developed the Music Preference Dimensions, categorizing music preferences into four major dimensions: Reflective and Complex, Intense and Rebellious, Upbeat and Conventional, and Energetic and Rhythmic. These dimensions help researchers understand the relationship between individual music preferences and personality traits.</p>
            </li>
            <li>
                <a href="#" target="_blank">Revised Music Preference Questionnaire (rMPQ)</a>
                <p>To improve the validity and reliability of the original MPQ, Rentfrow and Gosling proposed the revised version in 2011. The rMPQ includes more music genre categories and new music samples, covering a wider range of music types.</p>
            </li>
            <li>
                <a href="#" target="_blank">STOMP (Short Test of Music Preferences)</a>
                <p>Developed by Rentfrow and Gosling in 2003, STOMP is another music preference questionnaire designed for quick assessment of personal music preferences. It includes 14 music types, such as blues, electronic, and folk, which participants can rate based on their preferences. Its simplicity has made it widely used in research.</p>
            </li>
            <li>
                <a href="#" target="_blank">The Goldsmiths Musical Sophistication Index (Gold-MSI)</a>
                <p>This questionnaire not only assesses music preferences but also measures an individual's musical sophistication and engagement. Gold-MSI includes multiple dimensions such as musical training, perceptual skills, active engagement, and music preferences. It is one of the widely used tools in the field of music psychology today.</p>
            </li>
        </ul>
    </n-alert>




    
    <img src="../assets/er.png" alt="Description of image" style="width: 100%;height: auto;">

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

<!-- scoped关键词是限定样式的作用范围 -->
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

</style>
