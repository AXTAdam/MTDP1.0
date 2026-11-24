<script setup lang="ts">


</script>

<template>
    <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative; width: 710px; margin-left: auto; margin-right: auto;">
      <div style="padding-top: 100px;">
        <!-- Introduction Section -->
        <h1 style="font-size: 3em; color:#171C24; line-height: 1.1;">
            Introduction
          <br>
        </h1>

  
        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
  
        <!-- New Content: Introduction to MTDP -->
        <h2 style="margin-top: 30px;">Introduction</h2>
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          The music therapy data platform designed and implemented by West China Hospital of Sichuan University provides a knowledge base consisting of disease information tables, Target Group tables, Study tables, Reference information tables, Music Therapeutic Technique tables, Music-based Intervention tables, Session Content tables, Music Selection tables, and more.🎉
        </n-text>
  
        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
  
        <!-- What's MTDP Section -->
        <h2 style="margin-top: 30px;">What's MTDP?</h2>
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
            (｡･∀･)ﾉﾞHi there! Welcome to our Music Therapy Data Platform. This is your go-to resource for exploring the healing power of music in various therapeutic contexts. Our knowledge base is sourced from a curated selection of literature on music therapy from the PubMed database, ensuring that the information is standardized for subsequent data analysis and to provide a robust knowledge foundation for large language models. If you're interested in exploring personalized music therapy that suits your individual needs, designing clinical experiments for music therapy or music-based interventions, or seeking the possibilities of integrating music therapy with artificial intelligence...
        </n-text>

        <img src="../assets/figure2-2.png" alt="" style="width: 100%;height: auto;">
  
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          Our Music Therapy Platform provides a comprehensive knowledge base that bridges the gaps in existing music therapy literature. By integrating various music theories and validated technologies, we offer personalized music prescriptions for patients and support researchers in designing effective experiments. This platform emphasizes the importance of music selection and proposes innovative concepts such as intervention timing in surgical settings and the combination of music therapy with conventional treatments, ultimately advancing the field of digital therapeutics.
        </n-text>
  
        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
  
        <!-- Start Reading the Document Section -->
        <h2 style="margin-top: 30px;">Start Reading the Document</h2>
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
