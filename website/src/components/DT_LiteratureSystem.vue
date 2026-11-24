<script lang="ts">
import { defineComponent, ref, onMounted, Ref} from 'vue'
import { useRouter } from 'vue-router'
import { AlertCircleOutline } from '@vicons/ionicons5'

export default defineComponent({
  setup() {

    const MP_activeTab = ref('MP_Step1')  // 默认激活 Step1
    const MTCT_activeTab = ref('MTCT_Step1')  // 默认激活 Step1

    // 用于保存选中的性别和年龄值
    const sex_value1 = ref(null)
    const age_value1 = ref(null)

    // 用于保存选中的国家/地区值
    const country_value1 = ref(null)

    // 用于保存选中的疾病类型值
    const disease_type_value1 = ref(null)

    // 用于保存选中的疾病阶段值
    const disease_stage_value1 = ref(null)

    // 用于保存选中的干预设置值
    const intervention_setting_value1 = ref(null)

    // 用于保存选中的干预类型值
    const intervention_type_value1 = ref(null)

    // 用于保存选中的常规治疗类型值
    const conventional_type_value1 = ref(null)

    // 用于保存选中的音乐治疗主题值
    const theme_value1 = ref(null)

    // 用于保存选中的音乐治疗强度值
    const intensity_type_value1 = ref(null)

    // 用于保存选中的音乐类型值
    const genre_value1 = ref(null)

    // 用于保存选中的音乐特征和情感氛围值
    const rhythm_value1 = ref(null)

    // 用于保存选中的音乐选择/偏好策略值
    const selection_value1 = ref(null)


    const disease_type_value2 = ref(null)
    const disease_stage_value2 = ref(null)
    const conventional_type_value2 = ref(null)
    const age_value2 = ref(null)
    const country_value2 = ref(null)
    const intervention_setting_value2 = ref(null)
    const theme_value2 = ref(null)
    const intervention_type_value2 = ref(null)
    const session_duration_value2 = ref(null)
    const session_frequency_value2 = ref(null)
    const intensity_type_value2 = ref(null)
    const total_session_duration_value2 = ref(null)
    const timing_intervention_value2 = ref(null)
    const provider_value2 = ref(null)
    const selection_value2 = ref(null)
    const genre_value2 = ref(null)
    const rhythm_value2 = ref(null)
    const tempo_value2 = ref(null)
    const time_signature_value2 = ref(null)
    const music_instruments_value2 = ref(null)
    const technique_value2 = ref(null)

    const formData1: { 
      sex: string | null,
      age: string | null,
      country: string | null,
      diseaseType: string | null,
      diseaseStage: string | null,
      setting: string | null,
      interventionType: string | null,
      conventionalType: string | null,
      theme: string | null,
      intensity: string | null,
      selectionType: string | null,
    } = {
      sex: null,
      age: null,
      country: null,
      diseaseType: null,
      diseaseStage: null,
      setting: null,
      interventionType: null,
      conventionalType: null,
      theme: null,
      intensity: null,
      selectionType: null,
    };


    const formData2: {
      age: string | null,
      country: string | null,
      diseaseType: string | null,
      diseaseStage: string | null,
      setting: string | null,
      interventionType: string | null,
      conventionalType: string | null,
      theme: string | null,
      intensity: string | null,
      // genre: string | null,
      // rhythm: string | null,
      selectionType: string | null,
      duration: string | null,
      frequency: string | null,
      totalDuration: string | null,
      timing: string | null,
      provider: string | null,
      tech: string | null
    } = {
      age: null,
      country: null,
      diseaseType: null,
      diseaseStage: null,
      setting: null,
      interventionType: null,
      conventionalType: null,
      theme: null,
      intensity: null,
      // genre: null,
      // rhythm: null,
      selectionType: null,
      duration: null,
      frequency: null,
      totalDuration: null,
      timing: null,
      provider: null,
      tech: null
    };



    // 切换到下一个 Tab 的函数
    const MP_handleNext = (nextTab: string) => {
      // 保存当前表单数据的逻辑
      if (MP_activeTab.value === 'MP_Step1') {
        formData1.sex = sex_value1.value;
        formData1.age = age_value1.value;
        formData1.country = country_value1.value;
      } else if (MP_activeTab.value === 'MP_Step2') {
        formData1.diseaseType = disease_type_value1.value;
        formData1.diseaseStage = disease_stage_value1.value;
      } else if (MP_activeTab.value === 'MP_Step3') {
        formData1.setting = intervention_setting_value1.value;
        formData1.interventionType = intervention_type_value1.value;
        formData1.conventionalType = conventional_type_value1.value;
      } else if (MP_activeTab.value === 'MP_Step4') {
        formData1.theme = theme_value1.value;
        formData1.intensity = intensity_type_value1.value;
        // formData.genre = theme_value1.value;
        // formData.rhythm = theme_value1.value;
        formData1.selectionType = selection_value1.value;
      }
      console.log('Current Form1 Data:', formData1);
      MP_activeTab.value = nextTab  // 更新当前激活的Tab
    }

    const generateMPPrescription = () => {
      // 收集所有与选择匹配的 PMID
      const pmidSets: Set<string>[] = []; // 用于存储每个条件下的 PMIDs 列表
    
      if (formData1.country && country_list.value[formData1.country]) {
        pmidSets.push(new Set(country_list.value[formData1.country])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData1.diseaseType && disease_list.value[formData1.diseaseType]) {
        pmidSets.push(new Set(disease_list.value[formData1.diseaseType])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData1.conventionalType && conventional_list.value[formData1.conventionalType]) {
        pmidSets.push(new Set(conventional_list.value[formData1.conventionalType])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData1.setting && setting_list.value[formData1.setting]) {
        pmidSets.push(new Set(setting_list.value[formData1.setting])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData1.interventionType && intertention_list.value[formData1.interventionType]) {
        pmidSets.push(new Set(intertention_list.value[formData1.interventionType])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData1.theme && theme_list.value[formData1.theme]) {
        pmidSets.push(new Set(theme_list.value[formData1.theme])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData1.intensity && intensity_list.value[formData1.intensity]) {
        pmidSets.push(new Set(intensity_list.value[formData1.intensity])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData1.selectionType && strategy_list.value[formData1.selectionType]) {
        pmidSets.push(new Set(strategy_list.value[formData1.selectionType])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      let matchedPmids: string[] = [];
      if (pmidSets.length > 0) {
        matchedPmids = [...pmidSets.reduce((acc, set) => new Set([...acc].filter(x => set.has(x))))];
      }
      console.log('PMIDs:', pmidSets);
      console.log('Matched PMIDs:', matchedPmids);

      router.push({ 
        path: '/dtool_detail',
        query: { pmids: matchedPmids.join(',') }, // 将 PMIDs 作为查询参数传递
       });
    }

    const MTCT_handleNext = (nextTab: string) => {
      // 保存当前表单数据的逻辑
      if (MTCT_activeTab.value === 'MTCT_Step1') {
        formData2.diseaseType = disease_type_value2.value;
        formData2.diseaseStage = disease_stage_value2.value;
        formData2.conventionalType = conventional_type_value2.value;
        formData2.age = age_value2.value;
        formData2.country = country_value2.value;
      } else if (MTCT_activeTab.value === 'MTCT_Step2') {
        formData2.setting = intervention_setting_value2.value;
        formData2.theme = theme_value2.value;
        formData2.interventionType = intervention_type_value2.value;
      } else if (MTCT_activeTab.value === 'MTCT_Step3') {
        formData2.duration = session_duration_value2.value;
        formData2.frequency = session_frequency_value2.value;
        formData2.intensity = intervention_type_value2.value;
        formData2.totalDuration = total_session_duration_value2.value;
        formData2.timing = timing_intervention_value2.value;
        formData2.provider = provider_value2.value;
      } else if (MTCT_activeTab.value === 'MTCT_Step4') {

        formData2.tech = technique_value2.value;
        // formData.genre = theme_value1.value;
        // formData.rhythm = theme_value1.value;
        formData2.selectionType = selection_value2.value;
      }
      console.log('Current Form2 Data:', formData2

      );
      MTCT_activeTab.value = nextTab  // 更新当前激活的Tab
    }

    const generateMTCTPrescription = () => {
      // 收集所有与选择匹配的 PMID
      const pmidSets: Set<string>[] = []; // 用于存储每个条件下的 PMIDs 列表

      if (formData2.diseaseType && disease_list.value[formData2.diseaseType]) {
        pmidSets.push(new Set(disease_list.value[formData2.diseaseType])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.conventionalType && conventional_list.value[formData2.conventionalType]) {
        pmidSets.push(new Set(conventional_list.value[formData2.conventionalType])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.country && country_list.value[formData2.country]) {
        pmidSets.push(new Set(country_list.value[formData2.country])); // 将 PMIDs 转为 Set 并添加到数组中
      }

      if (formData2.setting && setting_list.value[formData2.setting]) {
        pmidSets.push(new Set(setting_list.value[formData2.setting])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.theme && theme_list.value[formData2.theme]) {
        pmidSets.push(new Set(theme_list.value[formData2.theme])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.interventionType && intertention_list.value[formData2.interventionType]) {
        pmidSets.push(new Set(intertention_list.value[formData2.interventionType])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.duration && duration_list.value[formData2.duration]) {
        pmidSets.push(new Set(duration_list.value[formData2.duration])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.frequency && frequency_list.value[formData2.frequency]) {
        pmidSets.push(new Set(frequency_list.value[formData2.frequency])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.intensity && intensity_list.value[formData2.intensity]) {
        pmidSets.push(new Set(intensity_list.value[formData2.intensity])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.totalDuration && total_duration_list.value[formData2.totalDuration]) {
        pmidSets.push(new Set(total_duration_list.value[formData2.totalDuration])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.timing && timing_list.value[formData2.timing]) {
        pmidSets.push(new Set(timing_list.value[formData2.timing])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.provider && provider_list.value[formData2.provider]) {
        pmidSets.push(new Set(provider_list.value[formData2.provider])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.selectionType && strategy_list.value[formData2.selectionType]) {
        pmidSets.push(new Set(strategy_list.value[formData2.selectionType])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      if (formData2.tech && tech_list.value[formData2.tech]) {
        pmidSets.push(new Set(tech_list.value[formData2.tech])); // 将 PMIDs 转为 Set 并添加到数组中
      }
      let matchedPmids: string[] = [];
      if (pmidSets.length > 0) {
        matchedPmids = [...pmidSets.reduce((acc, set) => new Set([...acc].filter(x => set.has(x))))];
      }
      console.log('PMIDs:', pmidSets);
      console.log('Matched PMIDs:', matchedPmids);

      router.push({ 
        path: '/dtool_detail2',
        query: { pmids: matchedPmids.join(',') }, // 将 PMIDs 作为查询参数传递
       });
    }



    // 国家和地区选项列表
    const countryOptions = [
      { label: 'United States', value: 'america' },
      { label: 'Canada', value: 'canada' },
      { label: 'United Kingdom', value: 'united kingdom' },
      { label: 'Australia', value: 'australia' },
      { label: 'China', value: 'china' },
      { label: 'Japan', value: 'japan' },
      { label: 'Germany', value: 'germany' },
      { label: 'France', value: 'france' },
      { label: 'Iceland', value: 'iceland' },
      { label: 'Spain', value: 'spain'},
      { label: 'Israel', value: 'israel'},
      { label: 'Greece', value: 'greece'},
      { label: 'Italy', value: 'italy'},
      { label: 'Sweden', value: 'sweden'},
      { label: 'South Korea', value: 'south korea'},
      { label: 'Denmark', value: 'denmark'},
      { label: 'Romania', value: 'romania'},
      { label: 'Poland', value: 'poland'},
      { label: 'Iran', value: 'iran'},
      { label: 'Mexico', value: 'mexico'},
      { label: 'Lebanon', value: 'lebanon'},
      { label: 'Turkey', value: 'turkey'},
      { label: 'Vietnam', value: 'vietnam'},
      { label: 'India', value: 'india'},
      { label: 'Finland', value: 'finland'},
      { label: 'Indonesia', value: 'indonesia'},
      { label: 'Thailand', value: 'thailand'},
      { label: 'Brazil', value: 'brazil'},
      { label: 'Norway', value: 'norway'},
      { label: 'Egypt', value: 'egypt'},
      { label: 'Saudi Arabia', value: 'saudi arabia'},
      { label: 'Malaysia', value: 'malaysia'},
      { label: 'Philippines', value: 'philippines'},
      { label: 'Russia', value: 'russia'},
      { label: 'Chile', value: 'chile'},
      { label: 'Switzerland', value: 'switzerland'},
      { label: 'Lithuania', value: 'lithuania'},
      // 添加其他国家和地区选项...
    ]

    const diseaseOptions1 = [
      {'label': "Alzheimer's disease", 'value': "alzheimer's disease"},
      {'label': 'Anxiety Disorders', 'value': 'anxiety disorders'},
      {'label': 'Audiological Disorders', 'value': 'audiological disorders'},
      {'label': 'Autism spectrum disorder (ASD)', 'value': 'autism spectrum disorder (asd)'},
      {'label': 'Cardiovascular Diseases', 'value': 'cardiovascular diseases'},
      {'label': 'Cataract', 'value': 'cataract'},
      {'label': 'Cerebral Palsy', 'value': 'cerebral palsy'},
      {'label': 'Cerebrovascular diseases', 'value': 'cerebrovascular diseases'},
      {'label': 'Chronic Fatigue Syndromes', 'value': 'chronic fatigue syndromes'},
      {'label': 'Chronic Pain', 'value': 'chronic pain'},
      {'label': 'Chronic Pain Syndromes', 'value': 'chronic pain syndromes'},
      {'label': 'Dementia', 'value': 'dementia'},
      {'label': 'Depressive Disorders', 'value': 'depressive disorders'},
      {'label': 'Developmental Disorders', 'value': 'developmental disorders'},
      {'label': 'Diseases of the musculoskeletal system and connective tissue', 'value': 'diseases of the musculoskeletal system and connective tissue'},
      {'label': 'Disorders of consciousness (DoC)', 'value': 'disorders of consciousness (doc)'},
      {'label': 'Epilepsy', 'value': 'epilepsy'},
      {'label': 'Feeding and Eating Disorders', 'value': 'feeding and eating disorders'},
      {'label': 'Fibrosis and cirrhosis of liver', 'value': 'fibrosis and cirrhosis of liver'},
      {'label': 'Functional Somatic Syndromes', 'value': 'functional somatic syndromes'},
      {'label': 'Gastrointestinal Diseases', 'value': 'gastrointestinal diseases'},
      {'label': 'Genetic Disorders', 'value': 'genetic disorders'},
      {'label': 'Glaucoma', 'value': 'glaucoma'},
      {'label': 'Hematologic Diseases', 'value': 'hematologic diseases'},
      {'label': 'Hemiplegia and hemiparesis', 'value': 'hemiplegia and hemiparesis'},
      {'label': 'Hypertension', 'value': 'hypertension'},
      {'label': 'Infertility', 'value': 'infertility'},
      {'label': 'Injuries', 'value': 'injuries'},
      {'label': 'Kidney Disease', 'value': 'kidney disease'},
      {'label': 'Nephrological Diseases', 'value': 'nephrological diseases'},
      {'label': 'Neurocognitive Disorders', 'value': 'neurocognitive disorders'},
      {'label': 'Neurodevelopmental Disorders', 'value': 'neurodevelopmental disorders'},
      {'label': 'Neurological Disease', 'value': 'neurological disease'},
      {'label': 'Neurological Disorders', 'value': 'neurological disorders'},
      {'label': 'Obsessive-Compulsive and Related Disorders', 'value': 'obsessive-compulsive and related disorders'},
      {'label': 'Oncology', 'value': 'oncology'},
      {'label': 'Pain', 'value': 'pain'},
      {'label': 'Parkinson’s disease', 'value': 'parkinson’s disease'},
      {'label': 'Premature Birth', 'value': 'premature birth'},
      {'label': 'Psychotic Disorders', 'value': 'psychotic disorders'},
      {'label': 'Respiratory Diseases', 'value': 'respiratory diseases'},
      {'label': 'Rheumatic Diseases', 'value': 'rheumatic diseases'},
      {'label': 'Schizophrenia Spectrum and Other Psychotic Disorders', 'value': 'schizophrenia spectrum and other psychotic disorders'},
      {'label': 'Sequelae of cerebrovascular disease', 'value': 'sequelae of cerebrovascular disease'},
      {'label': 'Stroke', 'value': 'stroke'},
      {'label': 'Trauma- and Stressor-Related Disorders', 'value': 'trauma- and stressor-related disorders'},
      {'label': 'Urolithiasis', 'value': 'urolithiasis'},
      {'label': 'Vascular Diseases', 'value': 'vascular diseases'},
      {'label': 'acute myocardial infarction (AMI)', 'value': 'acute myocardial infarction (ami)'}
  ];


    const diseaseStageOptions1 = [
        {'label': 'Mild', 'value': 'Mild'},
        {'label': 'Moderate', 'value': 'Moderate'},
        {'label': 'Severe', 'value': 'Severe'},
        ]

    const interventionSettingOptions1 = [
        {'label': 'General Hospitals', 'value': 'General Hospitals'},
        {'label': 'Outpatient Clinics', 'value': 'Outpatient Clinics'},
        {'label': 'Nursing Homes', 'value': 'Nursing Homes'},
        {'label': 'In-Home Settings', 'value': 'In-Home Settings'},
        {'label': 'Rehabilitation Centers', 'value': 'Rehabilitation Centers'},
        {'label': 'Other Venues', 'value': 'Other Venues'}]

    const interventionOptions1 = [
        {'label': 'Dancing/Movement', 'value': 'dancing/movement'},
        {'label': 'Improvisation', 'value': 'improvisation'},
        {'label': 'Instrument Playing', 'value': 'instrument playing'},
        {'label': 'Listening to Music', 'value': 'listening to music'},
        {'label': 'Listening to Music(Live Performance)', 'value': 'listening to music(live performance)'},
        {'label': 'Multimodal Combination (Combining Various Forms of Music Therapy)', 'value': 'multimodal combination (combining various forms of music therapy)'},
        {'label': 'Music Composition', 'value': 'music composition'},
        {'label': 'Music Training', 'value': 'music training'},
        {'label': 'Other Methods', 'value': 'other methods'},
        {'label': 'Singing', 'value': 'singing'},
        {'label': 'Specialized Music Therapy Techniques', 'value': 'specialized music therapy techniques'}
    ];


    const conventionalOptions1 = [
        { 'label': 'Chemotherapy', 'value': 'chemotherapy' },
        { 'label': 'Medication Therapy', 'value': 'medication therapy' },
        { 'label': 'Physical Therapy', 'value': 'physical therapy' },
        { 'label': 'Procedure', 'value': 'procedure' },
        { 'label': 'Psysical Therapy', 'value': 'psysical therapy' },
        { 'label': 'Radiation Therapy', 'value': 'radiation therapy' },
        { 'label': 'Rehabilitation Therapy', 'value': 'rehabilitation therapy' },
        { 'label': 'Standard of Care', 'value': 'standard of care' },
        { 'label': 'Surgical Therapy', 'value': 'surgical therapy' },
        { 'label': 'Other Therapy', 'value': 'other therapy' },
        { 'label': 'Not Combined', 'value': 'not combined' }
    ];


    const themeOptions1 = [
        {'label': 'Active Music Therapy (ACT)', 'value': 'act'},
        {'label': 'Receptive Music Therapy (Recep)', 'value': 'recep'},
        {'label': 'Music Medicine (MM)', 'value': 'mm'},
    ]


    const intensityOptions1 = [
        {'label': 'High', 'value':'high'},
        {'label': 'Low', 'value':'low'},
    ]

    const genreOptions1 = [
        { 'label': 'Classical', 'value': 'Classical' },
        { 'label': 'Popular', 'value': 'Popular' },
        { 'label': 'Rock', 'value': 'Rock' },
        { 'label': 'Jazz', 'value': 'Jazz' },
        { 'label': 'Blues', 'value': 'Blues' },
        { 'label': 'Hip Hop', 'value': 'Hip Hop' },
        { 'label': 'Electronic', 'value': 'Electronic' },
        { 'label': 'Reggae', 'value': 'Reggae' },
        { 'label': 'Country', 'value': 'Country' },
        { 'label': 'R&B / Soul', 'value': 'R&B / Soul' },
        { 'label': 'Folk', 'value': 'Folk' },
        { 'label': 'Latin', 'value': 'Latin' },
        { 'label': 'World Music', 'value': 'World Music' },
        { 'label': 'Gospel', 'value': 'Gospel' },
        { 'label': 'Other', 'value': 'Other' },
    ];


    const rhythmOptions1 = [
        {'label': 'Musical Characteristics (Upbeat)', 'value': 'Fast'},
        {'label': 'Musical Characteristics (Slow-paced)', 'value': 'Slow-paced'},
        {'label': 'Musical Characteristics (Unchange)', 'value': 'Unchange'},
        {'label': 'Musical Characteristics (Nolyrics)', 'value': 'Nolyrics'},
        {'label': 'Musical Characteristics (Soft)', 'value': 'Soft'},
        {'label': 'Musical Characteristics (Serene)', 'value': 'Serene'},
        {'label': 'Musical Characteristics (Harmonious)', 'value': 'Harmonious'},
        {'label': 'Emotional Atmosphere (Motivating)', 'value': 'Motivating'},
        {'label': 'Emotional Atmosphere (Relaxing)', 'value': 'Relaxing'},
        {'label': 'Emotional Atmosphere (Calming)', 'value': 'Calming'},
        {'label': 'Emotional Atmosphere (Cheerful)', 'value': 'Cheerful'},
        ]

    const selectionOptions1 = [
        {'label': 'Pre-selected or Designed by researcher', 'value': 'Pre-selected or Designed by researcher'},
        {'label': 'Participant selected from limited set', 'value': 'Participant selected from limited set'},
        {'label': 'Participant selected from own collection', 'value': 'Participant selected from own collection'},
        {'label': 'Tailored based on patient assessment', 'value': 'Tailored based on patient assessment'},
        {'label': 'Others strategy', 'value': 'Others strategy'},
    ]

    const sessionDurationOptions2 = [
        {'label': '≤30 minutes', 'value': '≤30'},
        {'label': '30~60 minutes', 'value': '30~60'},
        {'label': '60~90 minutes', 'value': '60~90'},
        {'label': '>90 minutes', 'value': '>90'},
    ]

    const sessionFrequencyOptions2 = [
        { 'label': 'Low Frequency (1 time / four weeks)', 'value': '1/4' },
        { 'label': 'Low Frequency (1 time / two weeks)', 'value': '1/2' },
        { 'label': 'Medium Frequency (1 time / week)', 'value': '1/1' },
        { 'label': 'Medium Frequency (1~3 times / week)', 'value': '1~3/1' },
        { 'label': 'High Frequency (3~5 times / week)', 'value': '3~5/1' },
        { 'label': 'High Frequency (5~7 times / week)', 'value': '5~7/1' },
        { 'label': 'High Frequency (7~14 times / week)', 'value': '7~14/1' },
        { 'label': 'High Frequency (14~21 times / week)', 'value': '14~21/1' },
        { 'label': 'Very High Frequency (>21 times / week)', 'value': '>21/1' },
        { 'label': 'Other Frequency / Cycles', 'value': 'other frequency/cycles' }
    ];


    const totalSessionDurationOptions2 = [
        {'label': 'Short-duration / Immediate Intervention (approximately ten to thirty minutes, or interventions conducted during surgical or medical procedures)', 'value': '≤60'},
        {'label': 'Short-term Intervention (A few days to a few weeks, not exceeding three months)', 'value': '60~120'},
        {'label': 'Medium-term Intervention (Between three months and one year)', 'value': '120~180'},
        {'label': 'Long-term Intervention (Typically more than one year)', 'value': '>180'},]

    const timingInterventionOptions2 = [
        { 
            'label': 'Preoperative Intervention', 
            'value': 'preoperative', 
            'description': 'Preoperative Intervention (conducted before surgery to prepare the patient, including assessments, education, and relaxation techniques)'
        },
        { 
            'label': 'Intraoperative Intervention', 
            'value': 'intraoperative', 
            'description': 'Intraoperative Intervention (conducted during surgery, focusing on monitoring and supporting the patient throughout the procedure)'
        },
        { 
            'label': 'Postoperative Intervention', 
            'value': 'postoperative', 
            'description': 'Postoperative Intervention (immediately after surgery, aiding recovery and pain management in the recovery room or ICU)'
        },
        { 
            'label': 'Location-based Intervention', 
            'value': 'location_based', 
            'description': 'Location-based Intervention (interventions conducted in specific settings, such as ICU admission or discharge, to ensure patient stability and support)'
        },
        { 
            'label': 'Condition-based Intervention', 
            'value': 'condition_based', 
            'description': 'Condition-based Intervention (triggered by patient states, like pre-sleep, awakening, or before meals, tailored to the patient’s immediate needs)'
        }
    ];

    const providerOptions2 = [
        {'label': 'Music Therapist', 'value': 'Music Therapist'},
        {'label': 'Non Music Therapist', 'value': 'Non Music Therapist'},
        // {'label': 'Occupational Therapist', 'value': 'Occupational Therapist'},
        // {'label': 'Physiotherapist', 'value': 'Physiotherapist'},
        // {'label': 'Psychologist', 'value': 'Psychologist'},
        // {'label': 'Nurse', 'value': 'Nurse'},
        // {'label': 'Other', 'value': 'Other'},
    ]

    const tempoOptions2 = [
        {'label': 'Lento (Slow 40-60 BPM)', 'value': 'Lento'},
        {'label': 'Adagio (Moderately slow 66-76 BPM)', 'value': 'Adagio'},
        {'label': 'Andante (Moderate 76-108 BPM)', 'value': 'Andante'},
        {'label': 'Moderato (Moderately fast 108-120 BPM)', 'value': 'Moderato'},]

    const timeSignatureOptions2 = [
        {'label': '2/4', 'value': '2/4'},
        {'label': '4/4', 'value': '4/4'},
        {'label': '2/2', 'value': '2/2'},
        {'label': '3/4', 'value': '3/4'},
        {'label': '6/8', 'value': '6/8'},
        {'label': 'Other', 'value': 'Other'},]

    const musicInstrumentsOptions2 = [
        { 'label': 'Piano', 'value': 'Piano' },
        { 'label': 'Guitar', 'value': 'Guitar' },
        { 'label': 'Violin', 'value': 'Violin' },
        { 'label': 'Flute', 'value': 'Flute' },
        { 'label': 'Drums', 'value': 'Drums' },
        { 'label': 'Saxophone', 'value': 'Saxophone' },
        { 'label': 'Trumpet', 'value': 'Trumpet' },
        { 'label': 'Cello', 'value': 'Cello' },
        { 'label': 'Clarinet', 'value': 'Clarinet' },
        { 'label': 'Harp', 'value': 'Harp' },
        { 'label': 'Trombone', 'value': 'Trombone' },
        { 'label': 'Accordion', 'value': 'Accordion' },
        { 'label': 'Bass Guitar', 'value': 'Bass Guitar' },
        { 'label': 'Oboe', 'value': 'Oboe' },
        { 'label': 'Banjo', 'value': 'Banjo' },
        { 'label': 'Mandolin', 'value': 'Mandolin' },
        { 'label': 'Electric Guitar', 'value': 'Electric Guitar' },
        { 'label': 'Synthesizer', 'value': 'Synthesizer' },
        { 'label': 'Ukulele', 'value': 'Ukulele' },
        { 'label': 'Organ', 'value': 'Organ' },
        { 'label': 'French Horn', 'value': 'French Horn' },
        { 'label': 'Bassoon', 'value': 'Bassoon' },
        { 'label': 'Harmonica', 'value': 'Harmonica' },
        { 'label': 'Tuba', 'value': 'Tuba' },
        { 'label': 'Marimba', 'value': 'Marimba' },
        { 'label': 'Xylophone', 'value': 'Xylophone' },
        { 'label': 'Bagpipes', 'value': 'Bagpipes' },
        { 'label': 'Sitar', 'value': 'Sitar' },
        { 'label': 'Tabla', 'value': 'Tabla' },
        { 'label': 'Djembe', 'value': 'Djembe' },
        { 'label': 'Didgeridoo', 'value': 'Didgeridoo' },
        { 'label': 'Other', 'value': 'Other' }
    ];

    const techniqueOptions2 = [
        { 'label': 'Physical Equipment', 'value': 'Physical Equipment' },
        { 'label': 'Software and Applications', 'value': 'Software and Applications' },
        { 'label': 'Melody-related Algorithms', 'value': 'Melody-related Algorithms' },
        { 'label': 'Other', 'value': 'Other' }
    ]

    const router = useRouter();

    const handleSubmit1 = () => {
      // 使用 Vue Router 跳转到 /dtool_detail 页面
      router.push({ path: '/dtool_detail' });
    };

    const loadJsonData = async (path: string, refVar: Ref<any>) => {
      try {
        const response = await fetch(path);
        refVar.value = await response.json();
        console.log(`成功读取 ${path}`);
        console.log(refVar.value);
      } catch (error) {
        console.error(`读取 ${path} 时出错:`, error);
      }
    };

    // 定义列表类型：键为字符串，值为字符串数组
    const country_list = ref<Record<string, string[]>>({});
    const disease_list = ref<Record<string, string[]>>({});
    const conventional_list = ref<Record<string, string[]>>({});
    const duration_list = ref<Record<string, string[]>>({});
    const frequency_list = ref<Record<string, string[]>>({});
    const intensity_list = ref<Record<string, string[]>>({});
    const intertention_list = ref<Record<string, string[]>>({});
    const provider_list = ref<Record<string, string[]>>({});
    const setting_list = ref<Record<string, string[]>>({});
    const strategy_list = ref<Record<string, string[]>>({});
    const tech_list = ref<Record<string, string[]>>({});
    const theme_list = ref<Record<string, string[]>>({});
    const timing_list = ref<Record<string, string[]>>({});
    const total_duration_list = ref<Record<string, string[]>>({});

    onMounted(() => {
      // 页面加载时执行的代码
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/country.json`, country_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/disease.json`, disease_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/conventional_therapy.json`, conventional_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/duration.json`, duration_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/frequency.json`, frequency_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/intensity.json`, intensity_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/intervention_type.json`, intertention_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/provider.json`, provider_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/setting.json`, setting_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/strategy.json`, strategy_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/tech_type.json`, tech_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/theme.json`, theme_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/timing.json`, timing_list);
      loadJsonData(`${import.meta.env.BASE_URL}data/dt/total_duration.json`, total_duration_list);
    });


    return {

      AlertCircleOutline,

      sex_value1,
      age_value1,
      country_value1,
      disease_type_value1,
      disease_stage_value1,
      intervention_setting_value1,
      intervention_type_value1,
      conventional_type_value1,
      theme_value1,
      intensity_type_value1,
      genre_value1,
      rhythm_value1,
      selection_value1,

      disease_type_value2,
      disease_stage_value2,
      conventional_type_value2,
      age_value2,
      country_value2,
      intervention_setting_value2,
      theme_value2,
      intervention_type_value2,
      session_duration_value2,
      session_frequency_value2,
      intensity_type_value2,
      total_session_duration_value2,
      timing_intervention_value2,
      provider_value2,
      selection_value2,
      genre_value2,
      rhythm_value2,
      tempo_value2,
      time_signature_value2,
      music_instruments_value2,
      technique_value2,

      countryOptions,
      diseaseOptions1,
      diseaseStageOptions1,
      interventionOptions1,
      interventionSettingOptions1,
      conventionalOptions1,
      themeOptions1,
      intensityOptions1,
      genreOptions1,
      rhythmOptions1,
      selectionOptions1,
      sessionDurationOptions2,
      sessionFrequencyOptions2,
      totalSessionDurationOptions2,
      timingInterventionOptions2,
      providerOptions2,
      tempoOptions2,
      timeSignatureOptions2,
      musicInstrumentsOptions2,
      techniqueOptions2,


      MP_activeTab,
      MTCT_activeTab,
      MP_handleNext,
      MTCT_handleNext,
      generateMPPrescription,
      generateMTCTPrescription,
      handleSubmit1,



    }
  }
})
</script>


<template>
    <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative; width: 710px; margin-left: auto; margin-right: auto;">
      <div style="padding-top: 100px;">
        <!-- Introduction Section -->
        <h1 style="font-size: 3em; color:#171C24; line-height: 1.1;">
            Recommendation System
          <br>
        </h1>

        <!-- <n-gradient-text type="info">
        Live Forever
      </n-gradient-text> -->


        <n-divider />

        <n-tabs 
        type="bar" 
        animated 
        style="text-align: left"
        justify-content="space-between"
        tab-style="color: #92BAFF;font-weight: bold;text-align: center;"
        >


          <n-tab-pane name="System1" tab="Music Prescription Recommendation System" >
            <n-alert title="For patients" type="success" style="margin-top: 20px;" :bordered="false">
              <span style="margin-top: 20px;">
                <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
                The Music Prescription Recommendation System is a music therapy tool specifically designed for patients, helping them receive personalized music therapy recommendations based on their health condition and treatment needs. Through an easy-to-use interface, patients can receive tailored music therapy prescriptions according to their medical conditions, emotional states, and more, assisting in improving both mental and physical health.
                </n-text>
              </span>
            </n-alert>
          <h2 style="margin-top: 30px;">Music Prescription Recommendation System</h2>
          <n-tabs justify-content="space-evenly" type="line" animated v-model:value="MP_activeTab">
        
            <!-- step1 -->
            
            <n-tab-pane name="MP_Step1" tab="Step1">
              <p>Step1 Baseline information</p>
              <n-form>
                <n-form-item label="Gender:" label-style="font-weight: bold;">
                  <n-radio-group v-model:value="sex_value1" name="Sex">
                    <n-radio value="male" label="Male" name="Sex">Male</n-radio>
                    <n-radio value="female" label="Female" name="Sex">Female</n-radio>
                  </n-radio-group>
                </n-form-item>
                <n-form-item label="Age(Years):" label-style="font-weight: bold;">
                  <n-radio-group v-model:value="age_value1" name="Age">
                    <n-radio value="<18" label="<18" name="18<">&lt18</n-radio>
                    <n-radio value="18-65" label="18-65" name="18-65">18-65</n-radio>
                    <n-radio value=">65" label=">65" name=">65">>65</n-radio>
                  </n-radio-group>
                </n-form-item>
                <n-form-item label="Country/Region:" label-style="font-weight: bold;">
                    <n-select
                    v-model:value="country_value1"
                    :options="countryOptions"
                    placeholder="Select your country/region"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <!-- <div class="footnote">* Country/Region: physical illness other than a mental disease.</div> -->
                <n-alert 
                title="Country/Region:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                  If your country or region is not included, please do not select this option.
                </n-alert>
              </n-form>
              <div class="button-container">
                <n-button type="primary" block secondary strong @click="MP_handleNext('MP_Step2')">Next</n-button>
              </div>
            </n-tab-pane>


            <n-tab-pane name="MP_Step2" tab="Step2">
              <p>Step2 Disease information</p>
              <n-form>
                <n-form-item label="Disease Type 1:" label-style="font-weight: bold;">
                    <n-select
                    multiple
                    v-model:value="disease_type_value1"
                    :options="diseaseOptions1"
                    placeholder="Select your Disease Type"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <!-- <div class="footnote">* Disease Type: The disease types are sourced from DSM-5 and ICD-10. If your disease type is not included, please do not select this option.</div> -->
                <n-alert 
                title="Disease Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                 The disease types are sourced from DSM-5 and ICD-10. If your disease type is not included, please do not select this option.
                </n-alert>
              
                <n-form-item label="Disease Severity 1:" label-style="font-weight: bold;">
                    <n-select
                    v-model:value="disease_stage_value1"
                    :options="diseaseStageOptions1" 
                    placeholder="Select your Disease Severity" 
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <!-- <div class="footnote">* The severity of the disease is based on your doctor's assessment. This option is only a simple descriptive requirement for the recommendation tool. If you are unsure about the severity of your condition or if your disease type has other stage or grade assessments (beyond simple categories like mild, moderate, or severe), please do not select this option.</div> -->
                <n-alert 
                title="Disease Severity:"

                bordered="false"
                > The severity of the disease is based on your doctor's assessment. This option is only a simple descriptive requirement for the recommendation tool. If you are unsure about the severity of your condition or if your disease type has other stage or grade assessments (beyond simple categories like mild, moderate, or severe), please do not select this option.</n-alert>
              
              </n-form>
              <div class="button-container">
                <n-button type="primary" block secondary strong @click="MP_handleNext('MP_Step3')">Next</n-button>
              </div>
            </n-tab-pane>

            <n-tab-pane name="MP_Step3" tab="Step3">
              <p>Step3 Baseline information</p>
              <n-form>
                <n-form-item label="Intervention Setting:" label-style="font-weight: bold;">
                    <n-select
                    multiple
                    v-model:value="intervention_setting_value1"
                    :options="interventionSettingOptions1"
                    placeholder="Select your Intervention Setting"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <n-alert 
                title="Intervention Setting:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                <n-table :bordered="false" :single-line="false" striped>
                  <thead>
                    <tr>
                      <th>Intervention Setting</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>General Hospitals</td>
                      <td>Large healthcare facilities providing a wide range of services, including emergency care, surgeries, and inpatient treatments.</td>
                    </tr>
                    <tr>
                      <td>Outpatient Clinics</td>
                      <td>Healthcare centers where patients receive medical treatments without staying overnight.</td>
                    </tr>
                    <tr>
                      <td>In-Home Settings</td>
                      <td>Music therapy provided in the patient's home, offering personalized care for individuals with mobility issues or those preferring treatment in a familiar environment.</td>
                    </tr>
                    <tr>
                      <td>Nursing Homes</td>
                      <td>Long-term care facilities for elderly individuals or those with chronic health conditions.</td>
                    </tr>
                    <tr>
                      <td>Rehabilitation Centers</td>
                      <td>Specialized facilities that help patients recover from surgery, injury, or substance abuse.</td>
                    </tr>
                    <tr>
                      <td>Other Venues</td>
                      <td>This category includes diverse locations outside traditional healthcare settings, such as schools, community centers, and outdoor environments.</td>
                    </tr>
                  </tbody>
                </n-table>

                </n-alert>
                <n-form-item label="Intervention Type 1:" label-style="font-weight: bold;">
                    <n-select
                    multiple
                    v-model:value="intervention_type_value1"
                    :options="interventionOptions1"
                    placeholder="Select your Intervention Type"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <n-alert 
                title="Intervention Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>

                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Intervention Type</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Dancing/Movement</td>
                        <td>Using dance or movement as a form of therapy, encouraging physical expression and emotional release through guided or improvised movements.</td>
                      </tr>
                      <tr>
                        <td>Improvisation</td>
                        <td>Creating spontaneous music through instruments or voice, allowing participants to express emotions and creativity in real time.</td>
                      </tr>
                      <tr>
                        <td>Instrument Playing</td>
                        <td>Playing musical instruments as a therapeutic activity, promoting motor skills, coordination, and emotional expression.</td>
                      </tr>
                      <tr>
                        <td>Listening to Music</td>
                        <td>Listening to recorded music for relaxation, emotional support, or cognitive stimulation.</td>
                      </tr>
                      <tr>
                        <td>Listening to Music (Live Performance)</td>
                        <td>Listening to live music performances as part of therapy, enhancing emotional engagement and social interaction.</td>
                      </tr>
                      <tr>
                        <td>Multimodal Combination</td>
                        <td>Combining various forms of music therapy, such as listening, playing instruments, and singing, to create a holistic therapeutic experience.</td>
                      </tr>
                      <tr>
                        <td>Music Composition</td>
                        <td>Creating original music compositions, often used for self-expression and emotional healing in therapy.</td>
                      </tr>
                      <tr>
                        <td>Music Training</td>
                        <td>Teaching music skills or theory, often as a means of cognitive stimulation and skill-building in therapy.</td>
                      </tr>
                      <tr>
                        <td>Other Methods</td>
                        <td>Other forms of music therapy not categorized in the above options, allowing for flexibility in therapeutic approaches.</td>
                      </tr>
                      <tr>
                        <td>Singing</td>
                        <td>Using singing as a therapeutic tool to enhance vocal expression, breathing, and emotional release.</td>
                      </tr>
                      <tr>
                        <td>Specialized Music Therapy Techniques</td>
                        <td>Advanced music therapy techniques designed for specific populations or therapeutic goals, often involving trained music therapists.</td>
                      </tr>
                    </tbody>
                  </n-table>

                </n-alert>
                <n-form-item label="Conventional Therapy Type 1:" label-style="font-weight: bold;">
                    <n-select
                    multiple
                    v-model:value="conventional_type_value1"
                    :options="conventionalOptions1"
                    placeholder="Select your Conventional Therapy Type"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <n-alert 
                title="Conventional Therapy Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>

                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Conventional Therapy</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Chemotherapy</td>
                        <td>A cancer treatment that uses drugs to destroy cancer cells. Music therapy may be used alongside chemotherapy to reduce anxiety and improve emotional well-being.</td>
                      </tr>
                      <tr>
                        <td>Medication Therapy</td>
                        <td>The use of prescribed medications to treat various medical conditions. Music therapy can complement medication therapy by addressing emotional and psychological aspects of treatment.</td>
                      </tr>
                      <tr>
                        <td>Physical Therapy</td>
                        <td>Therapy focused on improving physical function through exercises and manual techniques. Music therapy can be integrated to enhance motivation and emotional support during recovery.</td>
                      </tr>
                      <tr>
                        <td>Procedure</td>
                        <td>Medical procedures, such as surgeries or diagnostic tests. Music therapy may be used before or after procedures to help reduce stress and promote healing.</td>
                      </tr>
                      <tr>
                        <td>Psysical Therapy</td>
                        <td>Another reference to physical therapy, focused on rehabilitation of physical function, often involving music therapy as a complementary approach.</td>
                      </tr>
                      <tr>
                        <td>Radiation Therapy</td>
                        <td>A treatment that uses high doses of radiation to kill cancer cells. Music therapy may be employed to reduce the emotional stress associated with radiation treatments.</td>
                      </tr>
                      <tr>
                        <td>Rehabilitation Therapy</td>
                        <td>A therapy that helps individuals recover from injuries, surgeries, or other medical conditions. Music therapy is often used to support emotional recovery and enhance therapeutic engagement.</td>
                      </tr>
                      <tr>
                        <td>Standard of Care</td>
                        <td>The typical treatment protocols used for specific medical conditions. Music therapy can be combined with the standard of care to provide holistic treatment addressing both physical and emotional needs.</td>
                      </tr>
                      <tr>
                        <td>Surgical Therapy</td>
                        <td>Treatment involving surgical interventions. Music therapy may be used before or after surgery to reduce stress and aid in the recovery process.</td>
                      </tr>
                      <tr>
                        <td>Other Therapy</td>
                        <td>Refers to other types of conventional therapies not listed above. Music therapy can be integrated as a complementary therapy in many different medical treatments.</td>
                      </tr>
                      <tr>
                        <td>Not Combined</td>
                        <td>Indicates that music therapy is not combined with any conventional therapy in this case, used as a standalone intervention.</td>
                      </tr>
                    </tbody>
                  </n-table>


                </n-alert>
              </n-form>
              <div class="button-container">
                <n-button type="primary" block secondary strong @click="MP_handleNext('MP_Step4')">Next</n-button>
              </div>
            </n-tab-pane>

            <n-tab-pane name="MP_Step4" tab="Step4">
              <p>Step4 Music preference information</p>
              <n-form>
                <n-form-item label="Music Therapy Theme:" label-style="font-weight: bold;">
                    <n-select
                    multiple
                    v-model:value="theme_value1"
                    :options="themeOptions1"
                    placeholder="Select your Music Therapy Theme"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <n-alert 
                title="Theme Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Theme</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Music-based intervention</td>
                        <td>Refers to all experimental protocols that use music in various forms to study its therapeutic effects.</td>
                      </tr>
                      <tr>
                        <td>Music therapy</td>
                        <td>Therapy focused on improving physical function through exercises and manual techniques. Music therapy can be integrated to enhance motivation and emotional support during recovery.</td>
                      </tr>
                      <tr>
                        <td>Music medicine</td>
                        <td>Various types of music-based interventions delivered by health-care professionals.The interventions have health-promoting goals,but often do not have the therapeutic relationship and reciprocal musical interaction that are characteristic of music therapy.</td>
                      </tr>
                    </tbody>
                  </n-table>
                </n-alert>
                <n-form-item label="Music Therapy Intensity:" label-style="font-weight: bold;">
                    <n-select
                    v-model:value="intensity_type_value1"
                    :options="intensityOptions1"
                    placeholder="Select your Music Therapy Intensity"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <n-alert 
                title="Intensity Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Intensity</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>High</td>
                        <td>>60 minutes/week and Low-intensity aerobic exercises, yoga, walking, singing, clapping, drumming, instrumental performance.</td>
                      </tr>
                      <tr>
                        <td>Low</td>
                        <td> ≤60 minutes/week and Low-intensity relaxation activities, mindfulness meditation, reminiscence, conversation and communication, interactive games, breathing exercises</td>
                      </tr>
                    </tbody>
                  </n-table>
                </n-alert>
                <n-form-item label="Music Therapy Genre Type:" label-style="font-weight: bold;">
                    <n-select
                    multiple
                    v-model:value="genre_value1"
                    :options="genreOptions1"
                    placeholder="Select your Music Therapy Genre Type"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <n-alert 
                title="Genre Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                Music therapy utilizes various genres of music to address therapeutic goals across physical, emotional, cognitive, and social domains. The Music Therapy Genre Type refers to the diverse styles of music used in therapeutic settings to cater to the individual needs of patients. 
                </n-alert>
                <n-form-item label="Musical Characteristics and Emotional Atmosphere:" label-style="font-weight: bold;">
                    <n-select
                    multiple
                    v-model:value="rhythm_value1"
                    :options="rhythmOptions1"
                    placeholder="Select your Musical Characteristics and Emotional Atmosphere"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>
                <n-alert 
                title="Musical Characteristics and Emotional Atmosphere Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                Musical Characteristics and Emotional Atmosphere refer to the specific qualities of music—such as tempo, rhythm, melody, harmony, and dynamics—that influence the emotional response of listeners. These characteristics shape the mood, tone, and overall emotional impact of the music in a therapeutic setting. 
                </n-alert>

                <n-form-item label="Music Selection/Preference Strategy:" label-style="font-weight: bold;">
                    <n-select
                    v-model:value="selection_value1"
                    :options="selectionOptions1"
                    placeholder="Select your Music Selection/Preference Strategy"
                    clearable
                    style="width: 100%;"
                    />
                </n-form-item>

                <n-alert
                  title="Music Selection/Preference Strategy:"
                  bordered="false"
                >
                  <template #icon>
                    <n-icon>
                      <AlertCircleOutline />
                    </n-icon>
                  </template>

                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Description</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr>
                        <td>Pre-selected or Designed by Researcher</td>
                        <td>Music is pre-selected by the researcher or therapist based on the study design or therapeutic goals, without input from the participant.</td>
                      </tr>

                      <tr>
                        <td>Participant Selected from Limited Set</td>
                        <td>The participant chooses music from a pre-defined, limited set of options curated by the researcher or therapist.</td>
                      </tr>

                      <tr>
                        <td>Participant Selected from Own Collection</td>
                        <td>The participant selects music from their personal collection, allowing for highly personalized music choices.</td>
                      </tr>

                      <tr>
                        <td>Tailored Based on Patient Assessment</td>
                        <td>Music is selected or customized based on a detailed assessment of the patient’s therapeutic needs, preferences, and emotional state.</td>
                      </tr>

                      <tr>
                        <td>Other Strategies</td>
                        <td>Any other music selection methods not covered by the previous strategies, offering flexibility for unique therapeutic contexts.</td>
                      </tr>
                    </tbody>
                  </n-table>
                </n-alert>


              </n-form>
              <div class="button-container">
                <n-button type="primary" block secondary strong @click="generateMPPrescription">Submit</n-button>
              </div>
            </n-tab-pane>

        </n-tabs>

          </n-tab-pane>


<!--
**************************************************
*                                                *
*                        *
*                                                *
**************************************************
-->
<!--
**************************************************
*                                                *
*                        *
*                                                *
**************************************************
-->



          <n-tab-pane name="System2" tab="Music Therapy Clinical Trial Design System">


          <n-alert title="For doctors, nurses, researchers, and patients" type="success" style="margin-top: 20px;" :bordered="false">
            <span style="margin-top: 20px;">
              <n-text depth="3" style="font-size: 1.2em; line-height: 1.6;">
              The Music Therapy Clinical Trial Design System is a tool designed for medical professionals, researchers, and patients, aimed at supporting the design of clinical trials. It helps doctors and researchers create and optimize music therapy clinical trials, ensuring the scientific validity of the trial design and the appropriateness of patient participation. At the same time, patients can also use this system to understand the design logic and treatment options related to clinical trials.
              </n-text>
            </span>
          </n-alert>
        <!-- 面向研究人员 -->
        <h2 style="margin-top: 30px;">Music Therapy Clinical Trial Design System</h2>
        <n-tabs justify-content="space-evenly" type="line" animated v-model:value="MTCT_activeTab">
        
        <!-- step1 -->
        <n-tab-pane name="MTCT_Step1" tab="Step1">
          <p>Step1 Target Group Baseline Information</p>
          <n-form>
            <n-form-item label="Disease Type 1:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="disease_type_value2"
                :options="diseaseOptions1"
                placeholder="Select your Disease Type"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Disease Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                 The disease types are sourced from DSM-5 and ICD-10. If your disease type is not included, please do not select this option.
                </n-alert>
            <n-form-item label="Disease Stage/Grade 1:" label-style="font-weight: bold;">
                <n-select
                v-model:value="disease_stage_value2"
                :options="diseaseStageOptions1" 
                placeholder="Select your Disease Stage/Grade" 
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Disease Stage/Grade:"

                bordered="false"
                > The severity of the disease is based on your doctor's assessment. This option is only a simple descriptive requirement for the recommendation tool. If you are unsure about the severity of your condition or if your disease type has other stage or grade assessments (beyond simple categories like mild, moderate, or severe), please do not select this option.</n-alert>
              
            <n-form-item label="Conventional Therapy Type 1:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="conventional_type_value2"
                :options="conventionalOptions1"
                placeholder="Select your Conventional Therapy Type"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Conventional Therapy Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>

                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Conventional Therapy</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Chemotherapy</td>
                        <td>A cancer treatment that uses drugs to destroy cancer cells. Music therapy may be used alongside chemotherapy to reduce anxiety and improve emotional well-being.</td>
                      </tr>
                      <tr>
                        <td>Medication Therapy</td>
                        <td>The use of prescribed medications to treat various medical conditions. Music therapy can complement medication therapy by addressing emotional and psychological aspects of treatment.</td>
                      </tr>
                      <tr>
                        <td>Physical Therapy</td>
                        <td>Therapy focused on improving physical function through exercises and manual techniques. Music therapy can be integrated to enhance motivation and emotional support during recovery.</td>
                      </tr>
                      <tr>
                        <td>Procedure</td>
                        <td>Medical procedures, such as surgeries or diagnostic tests. Music therapy may be used before or after procedures to help reduce stress and promote healing.</td>
                      </tr>
                      <tr>
                        <td>Psysical Therapy</td>
                        <td>Another reference to physical therapy, focused on rehabilitation of physical function, often involving music therapy as a complementary approach.</td>
                      </tr>
                      <tr>
                        <td>Radiation Therapy</td>
                        <td>A treatment that uses high doses of radiation to kill cancer cells. Music therapy may be employed to reduce the emotional stress associated with radiation treatments.</td>
                      </tr>
                      <tr>
                        <td>Rehabilitation Therapy</td>
                        <td>A therapy that helps individuals recover from injuries, surgeries, or other medical conditions. Music therapy is often used to support emotional recovery and enhance therapeutic engagement.</td>
                      </tr>
                      <tr>
                        <td>Standard of Care</td>
                        <td>The typical treatment protocols used for specific medical conditions. Music therapy can be combined with the standard of care to provide holistic treatment addressing both physical and emotional needs.</td>
                      </tr>
                      <tr>
                        <td>Surgical Therapy</td>
                        <td>Treatment involving surgical interventions. Music therapy may be used before or after surgery to reduce stress and aid in the recovery process.</td>
                      </tr>
                      <tr>
                        <td>Other Therapy</td>
                        <td>Refers to other types of conventional therapies not listed above. Music therapy can be integrated as a complementary therapy in many different medical treatments.</td>
                      </tr>
                      <tr>
                        <td>Not Combined</td>
                        <td>Indicates that music therapy is not combined with any conventional therapy in this case, used as a standalone intervention.</td>
                      </tr>
                    </tbody>
                  </n-table>


                </n-alert>
            <n-form-item label="Age(Years):" label-style="font-weight: bold;">
              <n-radio-group v-model:value="age_value2" name="Age">
                <n-radio value="<18" label="<18" name="18<">&lt18</n-radio>
                <n-radio value="18-65" label="18-65" name="18-65">18-65</n-radio>
                <n-radio value=">65" label=">65" name=">65">>65</n-radio>
              </n-radio-group>
            </n-form-item>
            <n-form-item label="Country/Region:" label-style="font-weight: bold;">
                <n-select
                v-model:value="country_value2"
                :options="countryOptions"
                placeholder="Select your country/region"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Country/Region:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                  If your country or region is not included, please do not select this option.
            </n-alert>
            
          </n-form>
          <div class="button-container">
            <n-button type="primary" block secondary strong @click="MTCT_handleNext('MTCT_Step2')">Next</n-button>
          </div>
        </n-tab-pane>

        <n-tab-pane name="MTCT_Step2" tab="Step2">
          <p>Step2 Intervention information</p>
          <n-form>
            <n-form-item label="Intervention Setting:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="intervention_setting_value2"
                :options="interventionSettingOptions1"
                placeholder="Select your Intervention Setting"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Intervention Setting:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                <n-table :bordered="false" :single-line="false" striped>
                  <thead>
                    <tr>
                      <th>Intervention Setting</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>General Hospitals</td>
                      <td>Large healthcare facilities providing a wide range of services, including emergency care, surgeries, and inpatient treatments.</td>
                    </tr>
                    <tr>
                      <td>Outpatient Clinics</td>
                      <td>Healthcare centers where patients receive medical treatments without staying overnight.</td>
                    </tr>
                    <tr>
                      <td>In-Home Settings</td>
                      <td>Music therapy provided in the patient's home, offering personalized care for individuals with mobility issues or those preferring treatment in a familiar environment.</td>
                    </tr>
                    <tr>
                      <td>Nursing Homes</td>
                      <td>Long-term care facilities for elderly individuals or those with chronic health conditions.</td>
                    </tr>
                    <tr>
                      <td>Rehabilitation Centers</td>
                      <td>Specialized facilities that help patients recover from surgery, injury, or substance abuse.</td>
                    </tr>
                    <tr>
                      <td>Other Venues</td>
                      <td>This category includes diverse locations outside traditional healthcare settings, such as schools, community centers, and outdoor environments.</td>
                    </tr>
                  </tbody>
                </n-table>

                </n-alert>
            <n-form-item label="Music Therapy Theme:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="theme_value2"
                :options="themeOptions1"
                placeholder="Select your Music Therapy Theme"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Theme Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Theme</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Music-based intervention</td>
                        <td>Refers to all experimental protocols that use music in various forms to study its therapeutic effects.</td>
                      </tr>
                      <tr>
                        <td>Music therapy</td>
                        <td>Therapy focused on improving physical function through exercises and manual techniques. Music therapy can be integrated to enhance motivation and emotional support during recovery.</td>
                      </tr>
                      <tr>
                        <td>Music medicine</td>
                        <td>Various types of music-based interventions delivered by health-care professionals.The interventions have health-promoting goals,but often do not have the therapeutic relationship and reciprocal musical interaction that are characteristic of music therapy.</td>
                      </tr>
                    </tbody>
                  </n-table>
                </n-alert>
            <n-form-item label="Intervention Type 1:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="intervention_type_value2"
                :options="interventionOptions1"
                placeholder="Select your Intervention Type"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Intervention Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>

                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Intervention Type</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Dancing/Movement</td>
                        <td>Using dance or movement as a form of therapy, encouraging physical expression and emotional release through guided or improvised movements.</td>
                      </tr>
                      <tr>
                        <td>Improvisation</td>
                        <td>Creating spontaneous music through instruments or voice, allowing participants to express emotions and creativity in real time.</td>
                      </tr>
                      <tr>
                        <td>Instrument Playing</td>
                        <td>Playing musical instruments as a therapeutic activity, promoting motor skills, coordination, and emotional expression.</td>
                      </tr>
                      <tr>
                        <td>Listening to Music</td>
                        <td>Listening to recorded music for relaxation, emotional support, or cognitive stimulation.</td>
                      </tr>
                      <tr>
                        <td>Listening to Music (Live Performance)</td>
                        <td>Listening to live music performances as part of therapy, enhancing emotional engagement and social interaction.</td>
                      </tr>
                      <tr>
                        <td>Multimodal Combination</td>
                        <td>Combining various forms of music therapy, such as listening, playing instruments, and singing, to create a holistic therapeutic experience.</td>
                      </tr>
                      <tr>
                        <td>Music Composition</td>
                        <td>Creating original music compositions, often used for self-expression and emotional healing in therapy.</td>
                      </tr>
                      <tr>
                        <td>Music Training</td>
                        <td>Teaching music skills or theory, often as a means of cognitive stimulation and skill-building in therapy.</td>
                      </tr>
                      <tr>
                        <td>Other Methods</td>
                        <td>Other forms of music therapy not categorized in the above options, allowing for flexibility in therapeutic approaches.</td>
                      </tr>
                      <tr>
                        <td>Singing</td>
                        <td>Using singing as a therapeutic tool to enhance vocal expression, breathing, and emotional release.</td>
                      </tr>
                      <tr>
                        <td>Specialized Music Therapy Techniques</td>
                        <td>Advanced music therapy techniques designed for specific populations or therapeutic goals, often involving trained music therapists.</td>
                      </tr>
                    </tbody>
                  </n-table>

                </n-alert>
            <n-form-item label="Conventional Therapy Type 1:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="conventional_type_value2"
                :options="conventionalOptions1"
                placeholder="Select your Conventional Therapy Type"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Conventional Therapy Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>

                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Conventional Therapy</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Chemotherapy</td>
                        <td>A cancer treatment that uses drugs to destroy cancer cells. Music therapy may be used alongside chemotherapy to reduce anxiety and improve emotional well-being.</td>
                      </tr>
                      <tr>
                        <td>Medication Therapy</td>
                        <td>The use of prescribed medications to treat various medical conditions. Music therapy can complement medication therapy by addressing emotional and psychological aspects of treatment.</td>
                      </tr>
                      <tr>
                        <td>Physical Therapy</td>
                        <td>Therapy focused on improving physical function through exercises and manual techniques. Music therapy can be integrated to enhance motivation and emotional support during recovery.</td>
                      </tr>
                      <tr>
                        <td>Procedure</td>
                        <td>Medical procedures, such as surgeries or diagnostic tests. Music therapy may be used before or after procedures to help reduce stress and promote healing.</td>
                      </tr>
                      <tr>
                        <td>Psysical Therapy</td>
                        <td>Another reference to physical therapy, focused on rehabilitation of physical function, often involving music therapy as a complementary approach.</td>
                      </tr>
                      <tr>
                        <td>Radiation Therapy</td>
                        <td>A treatment that uses high doses of radiation to kill cancer cells. Music therapy may be employed to reduce the emotional stress associated with radiation treatments.</td>
                      </tr>
                      <tr>
                        <td>Rehabilitation Therapy</td>
                        <td>A therapy that helps individuals recover from injuries, surgeries, or other medical conditions. Music therapy is often used to support emotional recovery and enhance therapeutic engagement.</td>
                      </tr>
                      <tr>
                        <td>Standard of Care</td>
                        <td>The typical treatment protocols used for specific medical conditions. Music therapy can be combined with the standard of care to provide holistic treatment addressing both physical and emotional needs.</td>
                      </tr>
                      <tr>
                        <td>Surgical Therapy</td>
                        <td>Treatment involving surgical interventions. Music therapy may be used before or after surgery to reduce stress and aid in the recovery process.</td>
                      </tr>
                      <tr>
                        <td>Other Therapy</td>
                        <td>Refers to other types of conventional therapies not listed above. Music therapy can be integrated as a complementary therapy in many different medical treatments.</td>
                      </tr>
                      <tr>
                        <td>Not Combined</td>
                        <td>Indicates that music therapy is not combined with any conventional therapy in this case, used as a standalone intervention.</td>
                      </tr>
                    </tbody>
                  </n-table>


                </n-alert>
          </n-form>
          <div class="button-container">
            <n-button type="primary" block secondary strong @click="MTCT_handleNext('MTCT_Step3')">Next</n-button>
          </div>
        </n-tab-pane>

        <n-tab-pane name="MTCT_Step3" tab="Step3">
          <p>Step3 Session information</p>
          <n-form>
            <n-form-item label="Session Duration:" label-style="font-weight: bold;">
                <n-select
                v-model:value="session_duration_value2"
                :options="sessionDurationOptions2" 
                placeholder="Select your Session Duration" 
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
              title="Music Therapy Session Duration:"
              bordered="false"
            >
              <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
              </template>

              <n-table :bordered="false" :single-line="false" striped>
                <thead>
                  <tr>
                    <th>Session Duration</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>≤30 minutes</td>
                    <td>The music therapy session lasts for 30 minutes or less.</td>
                  </tr>
                  <tr>
                    <td>30~60 minutes</td>
                    <td>The music therapy session lasts between 30 and 60 minutes.</td>
                  </tr>
                  <tr>
                    <td>60~90 minutes</td>
                    <td>The music therapy session lasts between 60 and 90 minutes.</td>
                  </tr>
                  <tr>
                    <td>>90 minutes</td>
                    <td>The music therapy session lasts more than 90 minutes.</td>
                  </tr>
                </tbody>
              </n-table>
            </n-alert>

            <n-form-item label="⭐Session Frequency(average):" label-style="font-weight: bold;">
                <n-select
                v-model:value="session_frequency_value2"
                :options="sessionFrequencyOptions2" 
                placeholder="Select your Session Frequency(average)" 
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
              title="Music Therapy Session Frequency (Average):"
              bordered="false"
            >
              <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
              </template>

              <n-table :bordered="false" :single-line="false" striped>
                <thead>
                  <tr>
                    <th>Session Frequency</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Low Frequency (1 time / four weeks)</td>
                    <td>Music therapy is conducted once every four weeks.</td>
                  </tr>
                  <tr>
                    <td>Low Frequency (1 time / two weeks)</td>
                    <td>Music therapy is conducted once every two weeks.</td>
                  </tr>
                  <tr>
                    <td>Medium Frequency (1 time / week)</td>
                    <td>Music therapy is conducted once per week.</td>
                  </tr>
                  <tr>
                    <td>Medium Frequency (1~3 times / week)</td>
                    <td>Music therapy is conducted 1 to 3 times per week.</td>
                  </tr>
                  <tr>
                    <td>High Frequency (3~5 times / week)</td>
                    <td>Music therapy is conducted 3 to 5 times per week.</td>
                  </tr>
                  <tr>
                    <td>High Frequency (5~7 times / week)</td>
                    <td>Music therapy is conducted 5 to 7 times per week.</td>
                  </tr>
                  <tr>
                    <td>High Frequency (7~14 times / week)</td>
                    <td>Music therapy is conducted 7 to 14 times per week.</td>
                  </tr>
                  <tr>
                    <td>High Frequency (14~21 times / week)</td>
                    <td>Music therapy is conducted 14 to 21 times per week.</td>
                  </tr>
                  <tr>
                    <td>Very High Frequency (>21 times / week)</td>
                    <td>Music therapy is conducted more than 21 times per week.</td>
                  </tr>
                  <tr>
                    <td>Other Frequency / Cycles</td>
                    <td>Other session frequencies or cycles that do not fall into the predefined categories.</td>
                  </tr>
                </tbody>
              </n-table>
            </n-alert>

            <n-form-item label="⭐Session Intensity:" label-style="font-weight: bold;">
                <n-select
                v-model:value="intensity_type_value2"
                :options="intensityOptions1"
                placeholder="Select your Session Intensity"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Intensity Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Intensity</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>High</td>
                        <td>>60 minutes/week and Low-intensity aerobic exercises, yoga, walking, singing, clapping, drumming, instrumental performance.</td>
                      </tr>
                      <tr>
                        <td>Low</td>
                        <td> ≤60 minutes/week and Low-intensity relaxation activities, mindfulness meditation, reminiscence, conversation and communication, interactive games, breathing exercises</td>
                      </tr>
                    </tbody>
                  </n-table>
                </n-alert>
            <n-form-item label="Session Total Duration:" label-style="font-weight: bold;">
                <n-select
                v-model:value="total_session_duration_value2"
                :options="totalSessionDurationOptions2" 
                placeholder="Select your Session Total Duration" 
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
              title="Music Therapy Session Total Duration:"
              bordered="false"
            >
              <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
              </template>

              <n-table :bordered="false" :single-line="false" striped>
                <thead>
                  <tr>
                    <th>Total Duration</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Short-duration / Immediate Intervention</td>
                    <td>Typically lasts 10 to 30 minutes or interventions conducted during surgical or medical procedures.</td>
                  </tr>
                  <tr>
                    <td>Short-term Intervention</td>
                    <td>Lasts a few days to a few weeks, not exceeding three months.</td>
                  </tr>
                  <tr>
                    <td>Medium-term Intervention</td>
                    <td>Lasts between three months and one year.</td>
                  </tr>
                  <tr>
                    <td>Long-term Intervention</td>
                    <td>Lasts more than one year.</td>
                  </tr>
                </tbody>
              </n-table>
            </n-alert>

            <n-form-item label="Timing of Intervention*:" label-style="font-weight: bold;">
                <n-select
                v-model:value="timing_intervention_value2"
                :options="timingInterventionOptions2" 
                placeholder="Select your Timing of Intervention*" 
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
              title="Music Therapy Timing of Intervention:"
              bordered="false"
            >
              <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
              </template>

              <n-table :bordered="false" :single-line="false" striped>
                <thead>
                  <tr>
                    <th>Timing</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Preoperative Intervention</td>
                    <td>Conducted before surgery to prepare the patient, including assessments, education, and relaxation techniques.</td>
                  </tr>
                  <tr>
                    <td>Intraoperative Intervention</td>
                    <td>Conducted during surgery, focusing on monitoring and supporting the patient throughout the procedure.</td>
                  </tr>
                  <tr>
                    <td>Postoperative Intervention</td>
                    <td>Immediately after surgery, aiding recovery and pain management in the recovery room or ICU.</td>
                  </tr>
                  <tr>
                    <td>Location-based Intervention</td>
                    <td>Interventions conducted in specific settings, such as ICU admission or discharge, to ensure patient stability and support.</td>
                  </tr>
                  <tr>
                    <td>Condition-based Intervention</td>
                    <td>Triggered by patient states, like pre-sleep, awakening, or before meals, tailored to the patient’s immediate needs.</td>
                  </tr>
                </tbody>
              </n-table>
            </n-alert>

            <n-form-item label="Provider / Platform*:" label-style="font-weight: bold;">
                <n-select
                v-model:value="provider_value2"
                :options="providerOptions2" 
                placeholder="Select your Provider / Platform*" 
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
              title="Music Therapy Provider / Platform:"
              bordered="false"
            >
              <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
              </template>

              <n-table :bordered="false" :single-line="false" striped>
                <thead>
                  <tr>
                    <th>Provider / Platform</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Music Therapist</td>
                    <td>A licensed music therapist who is professionally trained to deliver music therapy interventions.</td>
                  </tr>
                  <tr>
                    <td>Non Music Therapist</td>
                    <td>Other healthcare professionals who implement music-based interventions, though they may not have specialized music therapy training.</td>
                  </tr>
                </tbody>
              </n-table>
            </n-alert>

          </n-form>
          <div class="button-container">
            <n-button type="primary" block secondary strong @click="MTCT_handleNext('MTCT_Step4')">Next</n-button>
          </div>
        </n-tab-pane>

        <n-tab-pane name="MTCT_Step4" tab="Step4">
          <p>Step4 Music Selection Criteria</p>
          <n-form>
            <n-form-item label="Music Selection/Preference Strategy:" label-style="font-weight: bold;">
                <n-select
                v-model:value="selection_value2"
                :options="selectionOptions1"
                placeholder="Select your Music Selection/Preference Strategy"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert
                  title="Music Selection/Preference Strategy:"
                  bordered="false"
                >
                  <template #icon>
                    <n-icon>
                      <AlertCircleOutline />
                    </n-icon>
                  </template>

                  <n-table :bordered="false" :single-line="false" striped>
                    <thead>
                      <tr>
                        <th>Strategy</th>
                        <th>Description</th>
                      </tr>
                    </thead>

                    <tbody>
                      <tr>
                        <td>Pre-selected or Designed by Researcher</td>
                        <td>Music is pre-selected by the researcher or therapist based on the study design or therapeutic goals, without input from the participant.</td>
                      </tr>

                      <tr>
                        <td>Participant Selected from Limited Set</td>
                        <td>The participant chooses music from a pre-defined, limited set of options curated by the researcher or therapist.</td>
                      </tr>

                      <tr>
                        <td>Participant Selected from Own Collection</td>
                        <td>The participant selects music from their personal collection, allowing for highly personalized music choices.</td>
                      </tr>

                      <tr>
                        <td>Tailored Based on Patient Assessment</td>
                        <td>Music is selected or customized based on a detailed assessment of the patient’s therapeutic needs, preferences, and emotional state.</td>
                      </tr>

                      <tr>
                        <td>Other Strategies</td>
                        <td>Any other music selection methods not covered by the previous strategies, offering flexibility for unique therapeutic contexts.</td>
                      </tr>
                    </tbody>
                  </n-table>
                </n-alert>
            <n-form-item label="Music Therapy Genre Type:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="genre_value2"
                :options="genreOptions1"
                placeholder="Select your Music Therapy Genre Type"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
                title="Genre Type:"
                bordered="false"
                >
                <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
                </template>
                Music therapy utilizes various genres of music to address therapeutic goals across physical, emotional, cognitive, and social domains. The Music Therapy Genre Type refers to the diverse styles of music used in therapeutic settings to cater to the individual needs of patients. 
                </n-alert>
            <n-form-item label="Musical Characteristics and Emotional Atmosphere*:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="rhythm_value2"
                :options="rhythmOptions1"
                placeholder="Select your Musical Characteristics and Emotional Atmosphere*"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
            title="Musical Characteristics and Emotional Atmosphere Type:"
            bordered="false"
            >
            <template #icon>
            <n-icon>
              <AlertCircleOutline />
            </n-icon>
            </template>
            Musical Characteristics and Emotional Atmosphere refer to the specific qualities of music—such as tempo, rhythm, melody, harmony, and dynamics—that influence the emotional response of listeners. These characteristics shape the mood, tone, and overall emotional impact of the music in a therapeutic setting. 
            </n-alert>
            <n-form-item label="Tempo Features (BPM):" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="tempo_value2"
                :options="tempoOptions2"
                placeholder="Select your Tempo Features (BPM)"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
              title="Tempo Features (BPM):"
              bordered="false"
            >
              <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
              </template>

              <n-table :bordered="false" :single-line="false" striped>
                <thead>
                  <tr>
                    <th>Tempo</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Lento (Slow 40-60 BPM)</td>
                    <td>Refers to slow-paced music, typically 40 to 60 beats per minute, often used for relaxation or calming therapy.</td>
                  </tr>
                  <tr>
                    <td>Adagio (Moderately slow 66-76 BPM)</td>
                    <td>Moderately slow tempo, ranging from 66 to 76 beats per minute, useful in creating a soothing and reflective mood.</td>
                  </tr>
                  <tr>
                    <td>Andante (Moderate 76-108 BPM)</td>
                    <td>Medium-paced tempo, between 76 and 108 beats per minute, ideal for balanced, moderate stimulation during therapy.</td>
                  </tr>
                  <tr>
                    <td>Moderato (Moderately fast 108-120 BPM)</td>
                    <td>Moderately fast tempo, 108 to 120 beats per minute, often used for more energetic or active therapeutic interventions.</td>
                  </tr>
                </tbody>
              </n-table>
            </n-alert>

            <n-form-item label="Time Signature*:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="time_signature_value2"
                :options="timeSignatureOptions2"
                placeholder="Select your Time Signature"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
              title="Time Signature:"
              bordered="false"
            >
              <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
              </template>

              <n-table :bordered="false" :single-line="false" striped>
                <thead>
                  <tr>
                    <th>Time Signature</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2/4</td>
                    <td>A time signature with two beats per measure, often associated with marches or other rhythmic movements in music therapy.</td>
                  </tr>
                  <tr>
                    <td>4/4</td>
                    <td>A common time signature, also known as "common time," used for a variety of therapeutic music interventions due to its balanced rhythm.</td>
                  </tr>
                  <tr>
                    <td>2/2</td>
                    <td>A time signature with two half-note beats per measure, often used for more structured rhythmic activities.</td>
                  </tr>
                  <tr>
                    <td>3/4</td>
                    <td>A waltz-like time signature with three beats per measure, frequently used in music therapy for creating flowing and gentle rhythms.</td>
                  </tr>
                  <tr>
                    <td>6/8</td>
                    <td>A compound time signature with six beats per measure, often giving a lilting or swinging feel in therapeutic music sessions.</td>
                  </tr>
                  <tr>
                    <td>Other</td>
                    <td>Any other time signatures that may be used in specialized or customized therapeutic settings.</td>
                  </tr>
                </tbody>
              </n-table>
            </n-alert>

            <n-form-item label="Music Instruments*:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="music_instruments_value2"
                :options="musicInstrumentsOptions2"
                placeholder="Select your Music Instruments*"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
              title="Music Instruments:"
              bordered="false"
            >
              <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
              </template>

              <n-table :bordered="false" :single-line="false" striped>
                <thead>
                  <tr>
                    <th>Instrument</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Piano</td>
                    <td>A versatile instrument commonly used in music therapy for its ability to create both calming and energizing music.</td>
                  </tr>
                  <tr>
                    <td>Guitar</td>
                    <td>Portable and adaptable, the guitar is frequently used in music therapy for live performance, improvisation, and group activities.</td>
                  </tr>
                  <tr>
                    <td>Drums/Percussion</td>
                    <td>Instruments like drums and other percussive tools are used to engage clients physically, promoting movement and rhythm awareness.</td>
                  </tr>
                  <tr>
                    <td>Violin</td>
                    <td>The violin offers a wide emotional range, making it useful in therapeutic settings for evoking deep emotional responses.</td>
                  </tr>
                  <tr>
                    <td>Other Instruments</td>
                    <td>Any other musical instruments that can be integrated into therapy based on the client’s preferences or therapeutic goals.</td>
                  </tr>
                </tbody>
              </n-table>
            </n-alert>

            <n-form-item label="Music Therapeutic Technique*:" label-style="font-weight: bold;">
                <n-select
                multiple
                v-model:value="technique_value2"
                :options="techniqueOptions2"
                placeholder="Select your Music Therapeutic Technique*"
                clearable
                style="width: 100%;"
                />
            </n-form-item>
            <n-alert 
              title="Music Therapeutic Technique:"
              bordered="false"
            >
              <template #icon>
                <n-icon>
                  <AlertCircleOutline />
                </n-icon>
              </template>

              <n-table :bordered="false" :single-line="false" striped>
                <thead>
                  <tr>
                    <th>Therapeutic Technique</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Physical Equipment</td>
                    <td>The use of physical tools or devices in music therapy, such as instruments, amplifiers, or specialized music therapy equipment to aid in treatment.</td>
                  </tr>
                  <tr>
                    <td>Software and Applications</td>
                    <td>Refers to the use of digital tools, software, or applications designed for music therapy, allowing for personalized, tech-based interventions.</td>
                  </tr>
                  <tr>
                    <td>Melody-related Algorithms</td>
                    <td>Techniques that involve the use of algorithms to generate or modify melodies, often used to tailor music specifically to therapeutic needs based on individual patient responses.</td>
                  </tr>
                  <tr>
                    <td>Other</td>
                    <td>Any other therapeutic techniques that don’t fall into the above categories, allowing flexibility for innovation in music therapy.</td>
                  </tr>
                </tbody>
              </n-table>
            </n-alert>




          </n-form>
          <div class="button-container">
            <n-button type="primary" block secondary strong @click="generateMTCTPrescription">Submit</n-button>
          </div>
        </n-tab-pane>

        </n-tabs>



          </n-tab-pane>                
        </n-tabs>
  
        <!-- <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" /> -->
  





        <!-- <img src="../assets/figure1.png" alt="" style="width: 100%;height: auto;"> -->
          

        <n-divider />


        

        <!-- <hr style="margin: 40px 0; border-top: 1px solid #e0e0e0;" /> -->
        <h2>Institutes for Systems Genetics, West China Hospital</h2>
        <p style="font-size: 1.2em; line-height: 1.6;">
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


.footnote{
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  background-color: #f1f6fe;
}

.button-container {
  display: flex;
  justify-content: center; /* Center the buttons by default */
  margin-top: 20px; /* Add some space above the buttons if needed */
  gap: 20px; /* Add space between buttons */
}


.n-form-item {
  margin-top: 15px; /* 每个表单项之间增加一些空白 */

}




</style>
