<script setup lang="ts">


</script>

<template>
    <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative; width: 710px; margin-left: auto; margin-right: auto;">
      <div style="padding-top: 100px;">
        <!-- Introduction Section -->
        <h1 style="font-size: 3em; color:#171C24; line-height: 1.1;">
          How to Begin
          <br>
        </h1>


        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />

        <h2 style="margin-top: 30px;">Preparation</h2>
        <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
          Before using MTDP to carry out your work, ensure that you understand the underlying ER diagram for building the knowledge base. The following concepts are particularly important:
        </n-text>

        <!-- <ul style="font-size: 1.2em; line-height: 1.6;">
          <li>📋 Disease Type</li>
          <li>⚕️ Intervention Type</li>
          <li>🧬 Combination Therapy Type</li>
          <li>🏥 Intervention Setting</li>
          <li>🎶 Music Therapeutic Technique</li>
          <li>🎯 Session Theme</li>
          <li>🎼 Music Selection Strategy</li>
        </ul> -->

        <p>
            <n-tag :bordered="false" style="margin-top: 5px;" type="info">
                ● Disease Type
            </n-tag> <br>
            <n-tag :bordered="false" style="margin-top: 5px;" type="info">
                ● Intervention Type
            </n-tag> <br>
            <n-tag :bordered="false" style="margin-top: 5px;" type="info">
                ● Combination Therapy Type
            </n-tag> <br>
            <n-tag :bordered="false" style="margin-top: 5px;" type="info">
                ● Intervention Setting
            </n-tag> <br>
            <n-tag :bordered="false" style="margin-top: 5px;" type="info">
                ● Music Therapeutic Technique
            </n-tag> <br>
            <n-tag :bordered="false" style="margin-top: 5px;" type="info">
                ● Session Theme
            </n-tag> <br>
            <n-tag :bordered="false" style="margin-top: 5px;" type="info">
                ● Music Selection Strategy
            </n-tag>
        </p>


        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
        <h2>Data Tables</h2>
        <n-table :single-line="false"><thead><tr><th>Table</th><th>Fields</th></tr></thead><tbody>
          <tr><td>Disease information</td><td>PMID, Disease_primary category, Disease_subcategory, Stage / Garde of Diseases</td></tr>
          <tr><td>Study population characteristics</td><td>PMID, Country, Age, Gender</td></tr>
          <tr><td>Reference information</td><td>PMID, Title, Authors, Journal/Book, Publication Year, Abstract</td></tr>
          <tr><td>Study design and outcomes</td><td>PMID, StudyDesign, Sample_Size, Experimental_Size, Control_Size, Goal/Effect on_sort, Goal/Effect_Detail, Effectiveness_evidence</td></tr>
          <tr><td>Music-based intervention design</td><td>PMID, Intervention_Type, Intervention_Setting, Intervention Device, Is Combination Therapy, Combination Therapy Type, Combination Therapy Detail, Theoretical Support</td></tr>
          <tr><td>Music therapy-based technologies</td><td>PMID, Technique Name, Technique Type, Technique Description</td></tr>
          <tr><td>Session design</td><td>PMID, Duration, Frequency, Study Period, Intervention _Node, Intervention _Theme, Provider/Platform, Intensity</td></tr>
          <tr><td>Intervention music design</td><td>PMID, Genre_Selection_Sort, Music_ selection strategy, Music Selection Criteria, SongList, Instrument</td></tr>
</tbody></n-table>
        <h2>Institutes for Systems Genetics, West China Hospital</h2>
        <p>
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
