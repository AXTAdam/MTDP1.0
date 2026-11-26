<script setup lang="ts">


</script>

<template>
<n-space vertical size="large" class="container">

<n-layout-content class="contact-content">

  <div style="padding-top: 100px;">


    <h1 style="font-size: 3.4em; color:#171C24; line-height: 1.1;">
      Contact us
      <br>
    </h1>

    <n-alert title="About us" type="info" style="margin-top: 20px;" :bordered="false">
      <div class="contact-row">
        <n-tag round :bordered="false" type="info">Group</n-tag>
        <a class="institute-link" href="https://isg.wchscu.cn/">
          Institutes for Systems Genetics, West China Hospital
        </a>
      </div>
      <div class="contact-row">
        <n-tag round :bordered="false" type="success">E-mail</n-tag>
        <span>bairong.shen@scu.edu.cn</span>
      </div>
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


<style scoped>
.contact-content {
  box-sizing: border-box;
  width: 100%;
  max-width: 758px;
  margin-inline: auto;
  padding: clamp(12px, 3vw, 24px);
}

.contact-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 10px;
  margin-block: 6px;
}

.institute-link {
  max-width: 100%;
  box-sizing: border-box;
  padding: 6px 12px;
  border: 1px solid #acc9e8;
  border-radius: 6px;
  background: #fff;
  color: #185690;
  font-weight: 600;
  line-height: 1.45;
}

.institute-link:hover { background: #edf5ff; }
.institute-link:focus-visible { outline: 2px solid #185690; outline-offset: 2px; }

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
