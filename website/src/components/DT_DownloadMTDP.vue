<script setup lang="ts">
import { dataPackUrl } from "../repository"
</script>

<template>
    <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative; width: 710px; margin-left: auto; margin-right: auto;">
      <div style="padding-top: 100px;">
        <!-- Introduction Section -->
        <h1 style="font-size: 3em; color:#171C24; line-height: 1.1;">
            💻 Download
          <br>
        </h1>


        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />

        <!-- New Content: Introduction to MTDP -->


        <n-alert title="📔  First time using this?" style="margin-top: 20px;font-size: 1.2em; line-height: 1.6" :bordered="false">
            <p style="margin-top: 5px; font-size: 1.2em; line-height: 1.6">
                If this is your first time, please read through this entire Wiki or the Quick Start Guide before you begin writing.
            </p>

            <p style="margin-top: 5px; font-size: 1.2em; line-height: 1.2">
                ● Read the Wiki: <router-link to="/digital_tool/writing-header">Start from Here</router-link>

            </p>

            <p style="margin-top: 5px; font-size: 1.2em; line-height: 1.2">
                ● Quick Start Guide: <router-link to="/digital_tool/how-to-start">How to Begin</router-link>
            </p>
        </n-alert>

        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />

        <h2 style="margin-top: 30px;">Download and extract data on this page or the browse page.</h2>

        <!-- <p style="font-size: 1.2em; line-height: 1.6;">
            Music therapy is a contemporary field that requires specialized skills and systematic knowledge. After several centuries of development, music therapy today has evolved into a mature and comprehensive applied discipline, encompassing a wide array of application areas and rich theoretical frameworks. As the most widely practiced form of art therapy, music therapy is not only cost-effective but also convenient and efficient.
        </p> -->
<!--
        <img src="../assets/figure1.png" alt="" style="width: 100%;height: auto;"> -->

        <img src="../assets/Download_guidance1.png" alt="Data Pack in the site navigation" style="width: 100%;height: auto;">
        <img src="../assets/Download_guidance2.png" alt="Browse table with raw and filtered CSV exports" style="width: 100%;height: auto;">
        <img src="../assets/Download_guidance3.png" alt="Disease category filter in Browse" style="width: 100%;height: auto;">
        <n-button
        tag="a" :href="dataPackUrl" target="_blank" rel="noopener"
        style="margin-bottom: 20px;margin-top: 20px;"
        strong secondary type="primary"
        >
            Download All Data
        </n-button>



        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />



        <!-- What's MTDP Section -->
        <!-- <h2 style="margin-top: 30px;">What's MTDP?</h2>
        <p style="font-size: 1.2em; line-height: 1.6;">
            connecting the isolated literature islands of music therapy and creating a music therapy data platform. This platform can serve as a knowledge base to nourish interpretable AI, provide personalized and dynamic music prescriptions for patients, and assist doctors and researchers in designing music therapy experiments.
        </p> -->
        <h2 style="margin-top: 30px;">Reminders</h2>
        <n-alert title="Important Reminders" type="success">
          <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
            <ol>
                <li>Current research on the impact of music therapy remains ongoing. Individuals with psychological or neurological conditions are encouraged to consult with a licensed healthcare professional before exploring music therapy options.</li>
                <li>The MTDP knowledge base undergoes regular updates, including error corrections and content additions, to ensure the accuracy and relevance of the information provided.</li>
                <li>Music therapy is an evolving field, requiring in-depth expertise and continuous learning. There is always the possibility of minor inaccuracies during the data collection process. If you encounter any issues or discrepancies, please contact us via the provided email; we value your contributions.</li>
                <li>For those interested in conducting further analyses or extending the use of this database, please refer carefully to the knowledge base’s E-R diagram. It will offer essential guidance for additional development work.</li>
            </ol>
          </n-text>
        </n-alert>





        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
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

</style>
