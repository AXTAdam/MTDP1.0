<script setup lang="ts">


</script>

<template>
<n-space vertical size="large" class="container">

<n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative;width: 710px;margin-left: auto; margin-right: auto;">
  
  <div style="padding-top: 100px;">


    <h1 style="font-size: 3.4em; color:#171C24; line-height: 1.1;">
        Questionnaire
      <br>
    </h1>

    <!-- <h1 style="font-size: 3.4em; color:#171C24; line-height: 1.1;">
      <a href="http://en.sysbio.org.cn" style="color: inherit; text-decoration: none;">Shen Lab</a>
      
    </h1> -->

    <n-alert title="Anxiety" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li><a href="https://psychology-tools.com/test/gad-7" target="_blank">Generalized Anxiety Disorder 7 Item Scale (GAD-7)</a></li>
            <li><a href="https://psychology-tools.com/test/hamilton-anxiety-rating-scale" target="_blank">Hamilton Anxiety Rating Scale (HAM-A)</a></li>
            <li><a href="https://psychology-tools.com/test/liebowitz-social-anxiety-scale" target="_blank">Liebowitz Social Anxiety Scale (LSAS)</a></li>
            <li><a href="https://psychology-tools.com/test/penn-state-worry-questionnaire" target="_blank">Penn State Worry Questionnaire (PSWQ)</a></li>
            <li><a href="https://psychology-tools.com/test/health-anxiety-inventory" target="_blank">Short Health Anxiety Inventory (HAI-18)</a></li>
            <li><a href="https://psychology-tools.com/test/spin" target="_blank">Social Phobia Inventory (SPIN)</a></li>
            <li><a href="https://psychology-tools.com/test/spence-childrens-anxiety-scale" target="_blank">Spence Children's Anxiety Scale (SCAS)</a></li>
            <li><a href="https://psychology-tools.com/test/taylor-manifest-anxiety-scale" target="_blank">Taylor Manifest Anxiety Scale (TMAS)</a></li>
            <li><a href="https://psychology-tools.com/test/zung-anxiety-scale" target="_blank">Zung Self-Rating Anxiety Scale (SAS)</a></li>
        </ul>
    </n-alert>

    <n-alert title="Depression" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li><a href="https://psychology-tools.com/test/epds" target="_blank">Edinburgh Postnatal Depression Scale (EPDS)</a></li>
            <li><a href="https://psychology-tools.com/test/geriatric-depression-scale" target="_blank">Geriatric Depression Scale (GDS)</a></li>
            <li><a href="https://psychology-tools.com/test/kutcher-adolescent-depression-scale" target="_blank">Kutcher Adolescent Depression Scale - 11-Item (KADS-11)</a></li>
            <li><a href="https://psychology-tools.com/test/major-depression-inventory" target="_blank">Major Depression Inventory (MDI)</a></li>
            <li><a href="https://psychology-tools.com/test/montgomery-asberg-depression-rating-scale" target="_blank">Montgomery-Asberg Depression Rating Scale (MADRS)</a></li>
            <li><a href="https://psychology-tools.com/test/phq-9" target="_blank">Patient Health Questionnaire (PHQ-9)</a></li>
            <li><a href="https://psychology-tools.com/test/zung-depression-scale" target="_blank">Zung Self-Rating Depression Scale (SDS)</a></li>
        </ul>
    </n-alert>

    <n-alert title="Addiction" type="info" style="margin-top: 20px;" :bordered="false">
      <ul>
        <li><a href="https://psychology-tools.com/test/bergen-shopping-addiction-scale" target="_blank">Bergen Shopping Addiction Scale (BSAS)</a></li>
        <li><a href="https://psychology-tools.com/test/cage-alcohol-questionnaire" target="_blank">CAGE Alcohol Questionnaire (CAGE)</a></li>
        <li><a href="https://psychology-tools.com/test/nods-clip" target="_blank">Diagnostic Screen for Gambling Disorders (NODS-CLiP)</a></li>
        <li><a href="https://psychology-tools.com/test/excessive-gaming-screening-tool" target="_blank">Excessive Gaming Screening Tool (EGST)</a></li>
        <li><a href="https://psychology-tools.com/test/internet-addiction-assessment" target="_blank">Internet Addiction Assessment (IAA)</a></li>
        <li><a href="https://psychology-tools.com/test/sast" target="_blank">Sexual Addiction Screening Test (SAST)</a></li>
      </ul>
    </n-alert>

    <n-alert title="ADHD" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
        <li><a href="https://psychology-tools.com/test/adult-adhd-self-report-scale" target="_blank">Adult ADHD Self-Report Scale (ASRSv1.1)</a></li>
        <li><a href="https://psychology-tools.com/test/vadrs-vanderbilt-adhd-diagnostic-rating-scale" target="_blank">Vanderbilt ADHD Diagnostic Rating Scale (VADRS)</a></li>
        </ul>
    </n-alert>

    
    <n-alert title="Aggression" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li><a href="https://psychology-tools.com/test/buss-perry-aggression-questionnaire" target="_blank">Buss Perry Aggression Questionnaire (BPAQ)</a></li>
        </ul>
    </n-alert>

    <n-alert title="Austim" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li><a href="https://psychology-tools.com/test/autism-spectrum-quotient" target="_blank">Autism Spectrum Quotient (AQ)</a></li>
            <li><a href="https://psychology-tools.com/test/autism-spectrum-screening-questionnaire" target="_blank">Autism Spectrum Screening Questionnaire (ASSQ)</a></li>
            <li><a href="https://psychology-tools.com/test/cast" target="_blank">Childhood Autism Spectrum Test (CAST)</a></li>
            <li><a href="https://psychology-tools.com/test/infant-toddler-checklist" target="_blank">Infant-Toddler Checklist (ITC)</a></li>
            <li><a href="https://psychology-tools.com/test/qchat-quantitative-checklist-for-autism-in-toddlers" target="_blank">Quantitative Checklist for Autism in Toddlers (Q-CHAT)</a></li>
            <li><a href="https://psychology-tools.com/test/raads-14" target="_blank">Ritvo Autism & Asperger Diagnostic Scale (RAADS-14)</a></li>
        </ul>
    </n-alert>

    <n-alert title="Bipolar" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li><a href="https://psychology-tools.com/test/altman-self-rating-mania-scale" target="_blank">Altman Self-Rating Mania Scale (ASRM)</a></li>
            <li><a href="https://psychology-tools.com/test/young-mania-rating-scale" target="_blank">Young Mania Rating Scale (YMRS)</a></li>
        </ul>
    </n-alert>  

    <n-alert title="Eating Disorders" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li><a href="https://psychology-tools.com/test/binge-eating-scale" target="_blank">Binge Eating Scale (BES)</a></li>
            <li><a href="https://psychology-tools.com/test/eat-26" target="_blank">Eating Attitudes Test - 26 Item (EAT-26)</a></li>
        </ul>
    </n-alert>

    <n-alert title="OCD" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li><a href="https://psychology-tools.com/test/obsessive-compulsive-inventory-revised" target="_blank">Obsessive Compulsive Inventory - Revised (OCI-R)</a></li>
        </ul>
    </n-alert>

    <n-alert title="Personality" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li><a href="https://psychology-tools.com/test/big-5-personality-test" target="_blank">Big 5 Personality Test (FFM)</a></li>
            <li><a href="https://psychology-tools.com/test/empathy-quotient" target="_blank">Empathy Quotient (EQ)</a></li>
            <li><a href="https://psychology-tools.com/test/pcl-22" target="_blank">Hare Psychopathy Checklist (Original) (PCL-22)</a></li>
            <li><a href="https://psychology-tools.com/test/personality-type-indicator" target="_blank">Personality Type Indicator (PTI)</a></li>
            <li><a href="https://psychology-tools.com/test/meq-30" target="_blank">Revised Mystical Experience Questionnaire (MEQ-30)</a></li>
            <li><a href="https://psychology-tools.com/test/toronto-empathy-questionnaire" target="_blank">Toronto Empathy Questionnaire (TEQ)</a></li>
        </ul>
    </n-alert>

    <n-alert title="PTSD" type="info" style="margin-top: 20px;" :bordered="false">
        <ul>
            <li><a href="https://psychology-tools.com/test/dissociative-experiences-scale" target="_blank">Dissociative Experiences Scale (DES-II)</a></li>
            <li><a href="https://psychology-tools.com/test/inventory-complicated-grief" target="_blank">Inventory of Complicated Grief (ICG)</a></li>
            <li><a href="https://psychology-tools.com/test/pc-ptsd-5" target="_blank">Primary Care PTSD Screen (DSM-5) (PC-PTSD-5)</a></li>
            <li><a href="https://psychology-tools.com/test/shutdown-dissociation-scale" target="_blank">Shutdown Dissociation Scale (SHUT-D)</a></li>
            <li><a href="https://psychology-tools.com/test/trauma-related-shame-inventory" target="_blank">Trauma-Related Shame Inventory (TRSI-24)</a></li>
        </ul>
    </n-alert>

    <n-alert title="Important Notice Regarding Self-Assessment" type="success" style="margin-top: 20px;" :bordered="false">
      <span style="margin-top: 20px;">
        While self-assessments can be a useful tool for gaining insights into your own well-being, they are not a substitute for professional medical advice. If you find that any of your responses suggest the presence of tendencies or symptoms that concern you, it is crucial to take these signs seriously. We strongly encourage you to seek medical attention or consult with a qualified healthcare professional immediately. Early intervention can make a significant difference in managing potential health issues.
      </span>
      <br>
      <span style="margin-top: 20px;">
        Your health and well-being are our top priorities. Please do not hesitate to reach out to a healthcare provider if you have any concerns.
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
