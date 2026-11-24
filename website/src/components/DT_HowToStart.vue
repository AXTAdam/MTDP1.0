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
          <li>🧬 Fundamental Therapy Type</li>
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
                ● Fundamental Therapy Type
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
        <h2>Data Entry Standards</h2>

        <img src="../assets/figure2-2.png" alt="" style="width: 100%;height: auto;">

        <h3>Reference Table</h3>
        <n-table striped>
          <thead>
            <tr>
              <th>Field name</th>
              <th>Field Descriptions</th>
              <th>Data Format</th>
              <th>Naming Conventions</th>
              <th>Coding Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>PMID</td>
              <td>PubMed Identifier, a unique number assigned to each PubMed record.</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Title</td>
              <td>The title of the publication.</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Authors</td>
              <td>The names of the authors of the publication.</td>
              <td>String</td>
              <td>Separate multiple authors by commas</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Journal</td>
              <td>The name of the journal in which the publication appeared.</td>
              <td>String</td>
              <td>None</td>
              <td></td>
            </tr>
            <tr>
              <td>Year</td>
              <td>The year the publication was published.</td>
              <td>Datetime</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Abstract</td>
              <td>A brief summary of the publication.</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
          </tbody>
        </n-table>

        <h3>Study Table</h3>
        <n-table striped>
          <thead>
            <tr>
              <th>Field name</th>
              <th>Field Descriptions</th>
              <th>Data Format</th>
              <th>Naming Conventions</th>
              <th>Coding Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>PMID</td>
              <td>PubMed Identifier, a unique number assigned to each PubMed record.</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Study Design</td>
              <td>The design of the study (e.g., randomized controlled trial, cohort study).</td>
              <td>String</td>
              <td>Use specific terms for study designs</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Sample Size</td>
              <td>The total number of participants in the study.</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Control Group</td>
              <td>Indicates whether the study includes a control group.</td>
              <td>Boolean (True/False)</td>
              <td>1 for True, 0 for False</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Evidence Level</td>
              <td>The level of evidence provided by the study (e.g., Level A, Level B, Level C).</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
          </tbody>
        </n-table>

        <h3>Target Group Table</h3>
        <n-table striped>
          <thead>
            <tr>
              <th>Field name</th>
              <th>Field Descriptions</th>
              <th>Data Format</th>
              <th>Naming Conventions</th>
              <th>Coding Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Country/Region</td>
              <td>The country or region where the study was conducted or where the participants are from.</td>
              <td>String</td>
              <td>None</td>
              <td></td>
            </tr>
            <tr>
              <td>Age</td>
              <td>The age of the participants in the study.</td>
              <td>String</td>
              <td>String for age ranges (e.g., "18-24")</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Gender</td>
              <td>The gender of the participants in the study.</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
          </tbody>
        </n-table>

        <h3>MTKB Table</h3>
        <n-table striped>
          <thead>
            <tr>
              <th>Field name</th>
              <th>Field Descriptions</th>
              <th>Data Format</th>
              <th>Naming Conventions</th>
              <th>Coding Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Outcome</td>
              <td>The specific outcomes measured in the study (e.g., symptom improvement, quality of life).</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Result</td>
              <td>The results related to the measured outcomes (e.g., statistical values, significance levels).</td>
              <td>String</td>
              <td>Use clear descriptions</td>
              <td>None</td>
            </tr>
          </tbody>
        </n-table>

        <h3>Disease Table</h3>
        <n-table striped>
          <thead>
            <tr>
              <th>Field name</th>
              <th>Field Descriptions</th>
              <th>Data Format</th>
              <th>Naming Conventions</th>
              <th>Coding Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Disease</td>
              <td>The specific disease or condition being studied or treated.</td>
              <td>String</td>
              <td>Use ICD 10 standardized terms</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Stage / Grade of Disease</td>
              <td>The stage or grade of the disease as classified in the study.</td>
              <td>String</td>
              <td>Use literature standardized terms</td>
              <td>None</td>
            </tr>
          </tbody>
        </n-table>

        <h3>Music-based Intervention Table</h3>
        <n-table striped>
          <thead>
            <tr>
              <th>Field name</th>
              <th>Field Descriptions</th>
              <th>Data Format</th>
              <th>Naming Conventions</th>
              <th>Coding Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Intervention Type</td>
              <td>The specific type of music-based intervention used in the study.</td>
              <td>String</td>
              <td>None</td>
              <td>1: Listening to Music, 2: Singing, 3: Dancing/Movement, 4: Music Making, 5: Improvisation, 6: Instrument Playing, 7: Music Training, 8: Multimodal Combination (Combining Various Forms of Music Therapy), 9: Specialized Music Therapy Techniques, 10: Other Methods</td>
            </tr>
            <tr>
              <td>Combined with fundamental therapy</td>
              <td>Indicates whether the music-based intervention is combined with fundamental therapy.</td>
              <td>String</td>
              <td>None</td>
              <td>1: Hospitals, 2: Clinics, 3: Outpatient Facilities, 4: Nursing Homes, 5: In-Home Settings, 6: Rehabilitation Centers, 7: Other Venues</td>
            </tr>
            <tr>
              <td>Intervention Setting</td>
              <td>The setting where the music-based intervention took place.</td>
              <td>String</td>
              <td>None</td>
              <td>1: Medication Therapy, 2: Surgical Therapy, 3: Physical Therapy, 4: Rehabilitation Therapy, 5: Other Therapy, 6: Chemotherapy, 7: Physical Therapy, 8: Procedure, 9: Standard of Care, 10: Radiation Therapy</td>
            </tr>
          </tbody>
        </n-table>

        <h3>Music Therapeutic Technique Table</h3>
        <n-table striped>
          <thead>
            <tr>
              <th>Field name</th>
              <th>Field Descriptions</th>
              <th>Data Format</th>
              <th>Naming Conventions</th>
              <th>Coding Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Technique Name</td>
              <td>The name of the specific music therapy technique.</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Method Description</td>
              <td>A detailed description of the method used in the music therapy technique.</td>
              <td>String</td>
              <td>None</td>
              <td>Clear descriptions</td>
            </tr>
          </tbody>
        </n-table>

        <h3>Session Content Table</h3>
        <n-table striped>
          <thead>
            <tr>
              <th>Field name</th>
              <th>Field Descriptions</th>
              <th>Data Format</th>
              <th>Naming Conventions</th>
              <th>Coding Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Content</td>
              <td>The specific content or activities included in the music therapy session.</td>
              <td>String</td>
              <td>None</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Session Duration</td>
              <td>The length of time for each music therapy session.</td>
              <td>Time</td>
              <td>None</td>
              <td>None</td>
            </tr>
          </tbody>
        </n-table>

        <h3>Music Selection Table</h3>
        <n-table striped>
          <thead>
            <tr>
              <th>Field name</th>
              <th>Field Descriptions</th>
              <th>Data Format</th>
              <th>Naming Conventions</th>
              <th>Coding Standards</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Music Selection Strategy</td>
              <td>The strategy used for selecting music.</td>
              <td>String</td>
              <td>1: Pre-selected, 2: Participant selected, ...</td>
              <td>None</td>
            </tr>
            <tr>
              <td>Genre</td>
              <td>The genre of the music used.</td>
              <td>String</td>
              <td>Standardized genre names</td>
              <td>None</td>
            </tr>
          </tbody>
        </n-table>


        <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" />
        <h2>Institutes for Systems Genetics, West China Hospital</h2>
        <p>
          Address: Institutes for Systems Genetics, D5-A10, Frontiers Science Center for Disease-related Molecular Network, No.2222 Xinchuan Road, Chengdu, Sichuan, China
          <br>
          E-mail: cmbd_admin@163.com
        </p>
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
