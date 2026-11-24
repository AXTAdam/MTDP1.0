<script setup lang="ts">


</script>

<template>
    <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative; width: 710px; margin-left: auto; margin-right: auto;">
      <div style="padding-top: 100px;">
        <!-- Introduction Section -->
        <h1 style="font-size: 3em; color:#171C24; line-height: 1.1;">
            Start from Here
          <br>
        </h1>

  
        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
  
        <!-- New Content: Introduction to MTDP -->
        <h2 style="margin-top: 30px;">What's Music Therapy?</h2>
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
            Music therapy is a contemporary field that requires specialized skills and systematic knowledge. After several centuries of development, music therapy today has evolved into a mature and comprehensive applied discipline, encompassing a wide array of application areas and rich theoretical frameworks. As the most widely practiced form of art therapy, music therapy is not only cost-effective but also convenient and efficient.
        </n-text>

        <img src="../assets/figure1.png" alt="" style="width: 100%;height: auto;">
  
        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
  
        <!-- What's MTDP Section -->
        <h2 style="margin-top: 30px;">What's Music Therapy Data Platform (MTDP)?</h2>
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          The Music Therapy Data Platform (MTDP) aims to bridge the fragmented "literature islands" of music therapy by creating a centralized, comprehensive data platform. This platform will serve as a robust knowledge base to empower interpretable AI, deliver personalized and adaptive music prescriptions tailored to individual patient needs, and support doctors and researchers in designing, evaluating, and refining music therapy experiments with precision and innovation.
        </n-text>

        <n-alert title="Important Reminders" type="success" style="margin-top: 30px;">
          <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">  
          <ol>
                <li>The effectiveness of music therapy is still under discussion in the academic community. Patients with a history of psychiatric or neurological disorders, or those with relevant concerns, should seek assistance from a qualified physician.</li>
                <li>The MTDP knowledge base is actively maintained, and there may be modifications to correct errors and periodic updates to the database.</li>
                <li>Music therapy is a modern field that requires specialized skills and systematic knowledge. In the process of data collection, errors may inevitably occur. If you encounter any related issues, please contact us via email; we greatly appreciate your feedback.</li>
                <li>If you need to conduct further analysis or secondary applications of the database, please read the introduction to the knowledge base's E-R diagram in detail, as it will assist you in further development.</li>
            </ol>
          </n-text>
        </n-alert>

  
        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
  
        <!-- Start Reading the Document Section -->
        <h2 style="margin-top: 30px;">Q&A</h2>
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          Welcome to the MTDP project Wiki, which provides the E-R diagram of the MTDP knowledge base, methods for downloading MTDP data, instructions for using the Digital Tool, and more.
        </n-text>
  
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          Before using MTDP, please be sure to carefully read the relevant sections. A clear understanding of the various components and functionalities of MTDP is essential to effectively utilize the MTDP Digital Tool to achieve your desired outcomes.
        </n-text>

        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
        <h2>Institutes for Systems Genetics, West China Hospital</h2>
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          Address: Institutes for Systems Genetics, D5-A10, Frontiers Science Center for Disease-related Molecular Network, No.2222 Xinchuan Road, Chengdu, Sichuan, China
          <br>
          E-mail: cmbd_admin@163.com
        </n-text>
      </div>
    </n-layout-content>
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
  color: #666;
  font-size: 16px;
  line-height: 32px;
  margin-bottom: 20px;
  letter-spacing: 0px;
  line-height: 2;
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
