<script setup lang="ts">


</script>

<template>
<n-space vertical size="large" class="container">

<n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative;width: 710px;margin-left: auto; margin-right: auto;">
  
  <div style="padding-top: 100px;">


    <h1 style="font-size: 3.4em; color:#171C24; line-height: 1.1;">
      Contact us
      <br>
    </h1>

    <!-- <h1 style="font-size: 3.4em; color:#171C24; line-height: 1.1;">
      <a href="http://en.sysbio.org.cn" style="color: inherit; text-decoration: none;">Shen Lab</a>
      
    </h1> -->

    <n-alert title="About us" type="info" style="margin-top: 20px;" :bordered="false">
      <n-tag round :bordered="false" type="info" style="margin-top: 5px;">
      Group
      </n-tag>
      Shen Lab
      <br>
      <n-tag round :bordered="false" type="success" style="margin-top: 5px;">
      E-mail
      </n-tag>
      bairong.shen@scu.edu.cn
      <br>

    </n-alert>

    <n-alert title="Contact us" type="success" style="margin-top: 20px;" :bordered="false">
      <span>
      We are always happy to hear your voice! If you have any questions, suggestions or need help, please feel free to contact 
      <a herf="http://en.sysbio.org.cn">us</a>
      in the following way.
      </span>
    </n-alert>

    <n-alert title="Division" type="info" style="margin-top: 20px;" :bordered="false">
      <div style="margin-top: 5px; margin-left: 5px;">
        Web design: Jiale Du<br>
        Back-end: Jiale Du<br>
        Data analysis: Jiale Du<br>
        Update: Zhichuan Xu<br>
        Adviser: Bairong Shen<br>
      </div>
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
