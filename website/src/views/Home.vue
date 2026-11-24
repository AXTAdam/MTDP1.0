<script lang="ts">
import { SearchOutline, MusicalNoteOutline, HomeOutline, PersonCircleOutline } from '@vicons/ionicons5'
import { defineComponent, ref, h, onMounted, reactive, watch, nextTick} from 'vue'
// import type { DataTableColumns } from 'naive-ui'
import {
  DataTableColumns,
} from 'naive-ui'
import { NTag, NButton } from 'naive-ui'


export default defineComponent({
  components: {
    SearchOutline,
    MusicalNoteOutline,
    HomeOutline,
    PersonCircleOutline
  },
  setup() {
    const mbi_data = ref([]);
    // const disease_data = ref([]);
    const showFeatures = ref(false);
    const searchQuery = reactive({ value: '' })

    const handleSearch = (value: string) => {
      searchQuery.value = value
      console.log('Search Query:', searchQuery.value)
    }

    const scrollToFeatures = () => {
      // 确保点击按钮后 showFeatures 被设置为 true
      console.log("Before setting showFeatures:", showFeatures.value); // 调试信息
      showFeatures.value = true;
      console.log("After setting showFeatures:", showFeatures.value); // 调试信息

      nextTick(() => {
        const element = document.getElementById('features');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      });
    };


    // Watch the searchQuery to debug the input value
    watch(() => searchQuery.value, (newValue, oldValue) => {
      console.log('Search Query changed from', oldValue, 'to', newValue)
    })

    onMounted(async () => {




      // var chartDom = document.getElementById("chart-container")!;
      // var myChart = echarts.init(chartDom);

      // var option = {
      //   // title: {
      //   //   text: 'The tendency of music therapy research'
      //   // },
      //   tooltip: {
      //     trigger: 'axis',
      //     axisPointer: {
      //       type: 'shadow'
      //     }
      //   },
      //   grid: {
      //     left: '3%',
      //     right: '4%',
      //     bottom: '3%',
      //     containLabel: true
      //   },
      //   xAxis: [
      //     {
      //       type: 'category',
      //       data: [
      //         1946, 1947, 1948, 1949, 1950, 1952, 1953, 1954, 1955, 1956, 1957, 1958,
      //         1959, 1960, 1961, 1962, 1963, 1964, 1965, 1966, 1967, 1968, 1969, 1970,
      //         1971, 1972, 1973, 1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1982,
      //         1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994,
      //         1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006,
      //         2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018,
      //         2019, 2020, 2021, 2022, 2023, 2024
      //       ],
      //       axisTick: {
      //         alignWithLabel: true
      //       }
      //     }
      //   ],
      //   yAxis: [
      //     {
      //       type: 'value'
      //     }
      //   ],
      //   series: [
      //     {
      //       name: 'Publications',
      //       type: 'bar',
      //       barWidth: '60%',
      //       color: '#3880FF',
      //       data: [
      //         6, 1, 4, 1, 3, 1, 2, 1, 1, 1, 3, 2, 3, 5, 2, 4, 1, 5, 5, 1, 5, 1, 10, 2,
      //         4, 4, 8, 11, 13, 8, 12, 18, 12, 9, 14, 8, 14, 10, 7, 16, 9, 4, 6, 12,
      //         17, 15, 14, 12, 18, 12, 9, 18, 36, 41, 43, 26, 39, 40, 50, 55, 67, 65,
      //         70, 77, 93, 98, 139, 162, 193, 153, 190, 204, 206, 282, 352, 365, 365, 4
      //       ]
      //     }
      //   ]
      // };
      
      // if (chartDom) {
      //     var myChart = echarts.init(chartDom);
      //     option && myChart.setOption(option);
      //     // 使用刚指定的配置项和数据显示图表。// “option && ” 避免option为空时出错
      // }


    });

    return {
      disease_data: disdata,
      MBIs_data: mbidata,
      Reference_data: refdata,

      mbi_data,
      searchQuery,
      handleSearch,
      showFeatures,

      disease_columns: create_DiseaseColumns(),
      MBIs_columns: create_MBIColumns(),
      Reference_columns: create_ReferenceColumns({
        ToPubmed(row: ReferenceType) {
          window.open(row.pubmed, '_blank')
        }
      }),

      scrollToFeatures,
      conditions,
      MTsettings,
      MTcombines,
      
      pagination: false as const,
      handleSelect (key: string | number) {
        console.log(key)
      }
    }
  }

  
  
})

type DiseaseType = {
  pmid: number
  disease: string
  stage: string[]
  icdcode: string
};

type MBIType = {
  no: number
  interventiontype: string[]
  combinedwith: string[]
  treatmentmethod: string[]
  interventionsetting: string[]
};

type ReferenceType = {
  title: string
  auther: string
  journal: string
  year: number
  pubmed: string
};

const create_DiseaseColumns = (): DataTableColumns<DiseaseType> => {
  return [
    {
      title: 'PMID',
      key: 'pmid'
    },
    {
      title: 'Disease',
      key: 'disease'
    },
    {
      title: 'Stage / Grade of Diseases',
      key: 'stage',
      render (row) {
        const tags = row.stage.map((tagKey) => {
          return tagKey === 'NA' 
            ? h('span', {}, tagKey)  // 如果 tagKey 为 'NA'，则返回一个文本节点
            : h(  // 否则返回一个标签节点
                NTag,
                {
                  style: {
                    marginRight: '6px'
                  },
                  type: 'info',
                  bordered: false,
                  size:'small',
                },
                {
                  default: () => tagKey
                }
              )
        })
        return tags
      }
    },
    {
      title: 'ICD & ICHI',
      key: 'icdcode'
    }
  ]
};

const create_MBIColumns = (): DataTableColumns<MBIType> => {
  return [
    {
      title: 'No.',
      key: 'no',
      width: 50
    },
    {
      title: 'Intervention Type',
      key: 'interventiontype',
      render (row) {
        const tags = row.interventiontype.map((tagKey) => {
          return h(
            NTag,
            {
              style: {
                marginRight: '6px'
              },
              type: 'info',
              bordered: false,
              size:'small'
            },
            {
              default: () => tagKey
            }
          )
        })
        return tags
      }
    },
    {
      title: 'Combined With',
      key: 'combinedwith',
      render (row) {
        const tags = row.combinedwith.map((tagKey) => {
          return tagKey === 'NA' 
            ? h('span', {}, tagKey)  // 如果 tagKey 为 'NA'，则返回一个文本节点
            : h(  // 否则返回一个标签节点
                NTag,
                {
                  style: {
                    marginRight: '6px'
                  },
                  type: 'info',
                  bordered: false,
                  size:'small',
                },
                {
                  default: () => tagKey
                }
              )
        })
        return tags
      }
    },
    {
      title: 'treatment method',
      key: 'treatmentmethod',
      render (row) {
        const tags = row.treatmentmethod.map((tagKey) => {
          return tagKey === 'NA' 
            ? h('span', {}, tagKey)  // 如果 tagKey 为 'NA'，则返回一个文本节点
            : h(  // 否则返回一个标签节点
                NTag,
                {
                  style: {
                    marginRight: '6px'
                  },
                  type: 'info',
                  bordered: false,
                  size:'small',
                },
                {
                  default: () => tagKey
                }
              )
        })
        return tags
      }
    },
    {
      title: 'Intervention Setting',
      key: 'interventionsetting',
      render (row) {
        const tags = row.interventionsetting.map((tagKey) => {
          return tagKey === 'NA' 
            ? h('span', {}, tagKey)  // 如果 tagKey 为 'NA'，则返回一个文本节点
            : h(  // 否则返回一个标签节点
                NTag,
                {
                  style: {
                    marginRight: '6px'
                  },
                  type: 'info',
                  bordered: false,
                  size:'small',
                },
                {
                  default: () => tagKey
                }
              )
        })
        return tags
      }
    }
  ]
};

const create_ReferenceColumns = ({
  ToPubmed
}: {
  ToPubmed: (row: ReferenceType) => void
}): DataTableColumns<ReferenceType> => {
  return [
    {
      title: 'Title',
      key: 'title'
    },
    {
      title: 'Auther',
      key: 'auther'
    },
    {
      title: 'Journal',
      key: 'journal'
    },
    {
      title: 'Year',
      key: 'year',
      width: 60
    },
    {
      title: 'Pubmed',
      key: 'pubmed',
      render (row) {
        return h(
          NButton,
          {
            strong: true,
            tertiary: true,
            size: 'small',
            onClick: () => ToPubmed(row)
          },
          { default: () => 'Pubmed link' }
        )
      }
    }
  ]
};

const refdata: ReferenceType[] = [
  {
      title: "Home-Based Gait Training Using Rhythmic Auditory Cues in Alzheimer's Disease: Feasibility and Outcomes",
      journal: "Front Med (Lausanne)",
      year: 2020,
      auther: "Wittwer JE, Winbolt M, Morris ME.",
      pubmed: "https:\/\/pubmed.ncbi.nlm.nih.gov\/32083083"
  },
  {
      title: "Music therapy and Alzheimer's disease: Cognitive, psychological, and behavioural effects",
      journal: "Neurologia",
      year: 2017,
      auther: "Gómez Gallego M, Gómez García J.",
      pubmed: "https:\/\/pubmed.ncbi.nlm.nih.gov\/26896913"
  },
  {
      title: "The Effects of Music Therapy on Cognition, Psychiatric Symptoms, and Activities of Daily Living in Patients with Alzheimer's Disease",
      journal: "J Alzheimers Dis",
      year: 2018,
      auther: "Lyu J, Zhang J, Mu H, Li W, Champ M, Xiong Q, Gao T, Xie L, Jin W, Yang W, Cui M, Gao M, Li M.",
      pubmed: "https:\/\/pubmed.ncbi.nlm.nih.gov\/29991131"
  }
]

const disdata: DiseaseType[] = [
    {
        "pmid": 32083083,
        "disease": "Alzheimer's disease",
        "stage": ["NA"],
        "icdcode": "nan"
    },
    {
        "pmid": 26896913,
        "disease": "Alzheimer's disease",
        "stage": ["Mild", "Moderate"],
        "icdcode": "nan"
    },
    {
        "pmid": 29991131,
        "disease": "Alzheimer's disease",
        "stage": ["Mild", "Moderate", "Severe"],
        "icdcode": "nan"
    }
]

const mbidata: MBIType[] = [
    {
        "no": 1,
        "interventiontype": [
            "Specialized Music Therapy Techniques"
        ],
        "combinedwith": [
            "NA"
        ],
        "treatmentmethod": [
            "NA"
        ],
        "interventionsetting": [
            "In-Home Settings"
        ]
    },
    {
        "no": 2,
        "interventiontype": [
            "Listening to Music",
            "Music Training",
            "Other Methods"
        ],
        "combinedwith": [
            "NA"
        ],
        "treatmentmethod": [
            "NA"
        ],
        "interventionsetting": [
            "Other Venues"
        ]
    },
    {
        "no": 3,
        "interventiontype": [
            "Singing",
            "Listening to Music"
        ],
        "combinedwith": [
            "NA"
        ],
        "treatmentmethod": [
            "NA"
        ],
        "interventionsetting": [
            "Hospitals"
        ]
    }
]


const conditions = ref([
  "Dementia",
  "Stroke",
  "Alzheimer's disease (AD)",
  "Traumatic brain injury",
  "ASD",
  "ADHD",
  "Disorders of consciousness",
  "Breast cancer",
  "Multiple sclerosis",
  "Tinnitus",
  "Fibromyalgia",
  "Pain",
  "Depression",
  "COPD"
])

const MTsettings = ref([
  "Hospitals",
  "Clinics",
  "Outpatient Facilities",
  "Nursing Homes",
  "In-Home Settings",
  "Rehabilitation Centers",
  "Other Venues",
])

const MTcombines = ref([
  "Medication Therapy",
  "Surgical Therapy",
  "Physical Therapy",
  "Rehabilitation Therapy",
  "Chemotherapy",
  "Radiation Therapy",
  "Physical Therapy",
  "Procedure",
  "Other Therapy",
])



</script>

<template>
  <n-space vertical size="large" id="scene">
    <n-layout data-depth="0.2">
      <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative;width: 1200px;margin-left: auto; margin-right: auto;">
        
        <!-- 这段是大标题+小行字 -->
        <div class="content">
          <div style="padding-top: 100px;align-items: center;" >
            <h1 style="font-size: 3.4em; text-align: center; color:#171C24; line-height: 1.1;">
              Knowledge base.
              <br>
              <span style="color:#647080;">
                For 
                <n-gradient-text 
                type="info" 
                style="font-size: 1em; font-weight: bold;"
                :gradient="{
                  deg: 45,
                  from: 'rgba(6,147,227,1)',
                  to: 'rgb(155,81,224)'
                }">
                  music therapy
                </n-gradient-text>
              </span>
            </h1>

          </div>
          <div>
            <p class="lead">
              Building a Music-Disease Knowledge Base with a Data Platform for Personalized Music Prescription.

              MIT licensed and built by 
              <a herf="https://github.com/blinkhor">blinkfor </a>
              <a herf="http://www.sysbio.org.cn/">in ISG</a>
              .
            </p>
          </div>

        </div>

        <!-- 这段是两个按钮 -->
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; width: 720px; margin-left: auto; margin-right: auto;">

          <div style="display: flex; justify-content: center; align-items: center; width: 100%; margin-left: 0; margin-right: 0; gap: 20px;">
                    <n-button strong type="primary" size="large" color="#575af6" 
                    style="font-weight: bold;"
                    @click="$router.push('/browse')">Browse MTKB</n-button>
                    <n-button strong type="primary" size="large" color="#ecebfc" 
                    text-color="#4539ea" 
                    style="font-weight: bold;"
                    @click="$router.push('/digital_tool/writing-header')">Learn more</n-button>
          </div>

          
          <!-- <div style="margin-top: 40px;display: flex; justify-content: center; width:720px; align-items: center; padding: 24px; position: relative;">
                    <n-input
                    v-model="searchQuery"
                    @input="handleSearch"
                    type="text" 
                    size="large" 
                    placeholder="Search MBIs"
                    color="#929EB7"
                    clearable
                    style="width: 100%; height: 60px; justify-content: center; align-items: center; box-shadow: 0px 6px 12px 0px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.08);"
                    >
                      <template #prefix>
                        <n-icon size="25">
                          <SearchOutline color="#929EB7"/>
                        </n-icon>
                      </template>
                    </n-input>
          </div> -->

          <div class="Datalist">            
                    <n-tabs 
                      type="bar" 
                      animated 
                      style="text-align: left"
                      justify-content="end"
                      tab-style="color: #92BAFF;font-weight: bold;text-align: center;"
                      >
                      <template #prefix>
                        <H4 style="color: #929EB7;">Data Platform</H4>
                      </template>

                      <n-tab-pane name="Disease" tab="Disease" >
                        <n-data-table :columns="disease_columns" :data="disease_data" />
                      </n-tab-pane>
                      <n-tab-pane name="MBIs" tab="MBIs">
                        <n-data-table :columns="MBIs_columns" :data="MBIs_data" />
                      </n-tab-pane>
                      <n-tab-pane name="Reference" tab="Reference">
                        <n-data-table 
                        :columns="Reference_columns" 
                        :data="Reference_data" 
                        :pagination="pagination"
                        />
                      </n-tab-pane>
                      
                    </n-tabs>
          </div>


        </div>



        <!-- 这段是研究进展
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; width: 720px; margin-left: auto; margin-right: auto;">
          <h2 class="features-title">What are the trends in music therapy research?</h2>        
          <div id="chart-container" style="width: 100%; height: 400px; margin-top: 50px;"></div>        
                  <n-card style="margin-top: 50px;">
                  <n-steps vertical current="4">
                    <n-step
                      title="2023.4.20-The MTKB project was initiated"
                      description="The project team aims to develop a visualized, integrated music therapy data platform for accessible research support."
                    />
                    <n-step
                      title="2023.11.20-Data collection and Website construction"
                      description="The project team has completed the expansion of data and the construction of a user-friendly website, providing comprehensive access to music therapy research."
                    />
                    <n-step
                      title="2023.12.20-Website functional optimization"
                      description="The project team optimized the website architecture, cleaned and structured the data in the dataset, added a help section, and introduced new download functionalities, among other visualization tasks."
                    />
                  <n-step
                      title="2024-Paper submission"
                      description="The project team has essentially completed the initial draft and the basic construction of the website."
                    />
                  </n-steps>
                  </n-card>

                  
        </div> -->

        <!-- 初始隐藏，点击按钮后浮现的部分 -->
        <transition name="fade">
          <div v-show="showFeatures" class="features-container" id="features">
            <h2 class="features-title">What are the features of Music Therapy?</h2>
            <div class="features-grid">
              <div class="feature-item">
                <n-icon-wrapper :size="40" :border-radius="90" color="#218bde">
                <n-icon size="22">
                  <MusicalNoteOutline color="white"/>
                </n-icon>
                </n-icon-wrapper>
                <h3>Management of Various Conditions</h3>
                <p>
                  Music therapy is effective for managing a range of conditions, including dementia, brain injuries, stroke, Parkinson's disease, cancer, autism, emotional disorders, and anxiety.
                </p>
              </div>
              <div class="feature-item">
                <n-icon-wrapper :size="40" :border-radius="90" color="#5a6edb">
                <n-icon size="22">
                  <HomeOutline color="white"/>
                </n-icon>
                </n-icon-wrapper>
                <h3>Flexible Therapy Settings</h3>
                <p>
                  Music therapy can be conducted in various settings such as hospitals, schools, nursing homes, and mental health centers, with both inpatient and outpatient options available.
                </p>
              </div>
              <div class="feature-item">
                <n-icon-wrapper :size="40" :border-radius="90" color="#4539ea">
                <n-icon size="22">
                  <PersonCircleOutline color="white"/>
                </n-icon>
                </n-icon-wrapper>
                <h3>Personalized and Safe Therapy</h3>
                <p>
                  Therapists tailor sessions to individual needs and goals, using methods like music creation, instrument playing, and improvisation. Music therapy is generally safe with low risks.
                </p>
              </div>
            </div>

            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; margin-left: auto; margin-right: auto;">
              <n-tabs default-value="oasis" justify-content="space-evenly" type="line">
              <n-tab-pane name="browse" tab="Browse">
                <div style="text-align: center;padding: 20px;">
                  <h2>Most Popular Conditions and Treatments We Support</h2>
                  <p>Easily explore the conditions, choose your favorite condition and treatment:</p>
                  <div class="button-grid">
                    <n-button strong type="primary" size="large" color="#575af6" v-for="condition in conditions" :key="condition" class="condition-button">
                      {{ condition }}
                    </n-button>
                    <n-button strong type="primary" size="large" color="#6effc2" v-for="setting in MTsettings" :key="setting" class="condition-button">
                      {{ setting }}
                    </n-button>
                    <n-button strong type="primary" size="large" color="#ffe757" v-for="combine in MTcombines" :key="combine" class="condition-button">
                      {{ combine }}
                    </n-button>
                  </div>
                </div>
              </n-tab-pane>
              <n-tab-pane name="FITTVP" tab="FITTVP">
                <div style="text-align: center;padding: 20px;">
                  <h2>FITTVP in music therapy</h2>
                  <p>Easily explore the conditions, choose your favorite condition and treatment:</p>
                  <div class="button-grid">
                    <n-button strong type="primary" size="large" color="#575af6" v-for="condition in conditions" :key="condition" class="condition-button">
                      {{ condition }}
                    </n-button>
                    <n-button strong type="primary" size="large" color="#57efab" v-for="setting in MTsettings" :key="setting" class="condition-button">
                      {{ setting }}
                    </n-button>
                    <n-button strong type="primary" size="large" color="#efab57" v-for="combine in MTcombines" :key="combine" class="condition-button">
                      {{ combine }}
                    </n-button>
                  </div>
                </div>
              </n-tab-pane>
              <n-tab-pane name="jay chou" tab="周杰伦">
                七里香
              </n-tab-pane>
            </n-tabs>
            </div>
          </div>
        </transition>


        <!-- <Parallaxy
          :speed="100"
        >
          <img src="..\assets\west_china_school_of_medicine.png" class="w-1/3 lg:w-1/2">
        </Parallaxy> -->

        <!-- <div id="fixed-player">
          <h2>Music Player</h2>
          <audio controls>
            <source src="..\assets\The Way - Florian Bur.mp3" type="audio/mpeg">
            Your browser does not support the audio element.
          </audio>
        </div> -->

      </n-layout-content>

    </n-layout>
  </n-space>
</template>

<!-- scoped关键词是限定样式的作用范围 -->
<style scoped>
body {
  font-family: 'Roboto', sans-serif; /* 应用 Roboto 字体 */
  overflow: auto !important; /* 保留滚动功能 */
  scrollbar-width: none !important; /* Firefox 隐藏滚动条 */
}

body::-webkit-scrollbar {
  display: none !important; /* Chrome, Safari 和 Edge 隐藏滚动条 */
}

* {
  scrollbar-width: none; /* Firefox 隐藏滚动条 */
}

*::-webkit-scrollbar {
  display: none; /* Chrome, Safari 和 Edge 隐藏滚动条 */
}



a {
  color: #3880FF;
  text-decoration: none;
  transition:border-color 0.3s;
  border-bottom:1px solid transparent;
}

a:hover {
  color: #3880FF;
  border-bottom-color: #5a96ff;
}
.logo {
  height: 2em; /* 设置logo的高度为6em */
  padding: 0em; /* 设置logo的内边距为1.5em */
  will-change: filter; /* 声明filter属性将会被改变 */
  transition: filter 300ms; /* 设置过渡效果，当filter属性改变时，过渡时间为300毫秒 */
}
.logo:hover {
  filter: drop-shadow(0 0 2em #242424); /* 当鼠标悬停在logo上时，添加一个2em的阴影效果，颜色为#ecf0f1 */
}

.navi{
  color: #3d3d3d;
  font-weight: bold;
}

h1 {
  font-size: 48px;
  line-height: 54px;
  font-weight: 700;
  letter-spacing: -0.03em;
}

h2 {
  font-size: 24px;
  color: #333;
}

p {
  font-size: 16px;
  color: #666;
  margin-bottom: 20px;
}

.content{
  max-width: 650px;
  margin: 0 auto;
  padding: 30px;
}

.lead{
  font-size: 18px;
  line-height: 32px;
  font-weight: 500;
  margin-bottom: 0px;
  margin-top: 40px;
  text-align: center;
  max-width: 650px;
  line-height: 2;
}



.Datalist{
  display: flex;
  justify-content: space-between;
  padding-top: 60px;
  width: 720px;
  margin-left: auto;
  margin-right: auto;
}

.tabpane{
  color: #92BAFF;
  font-weight: bold;
}

.features-container {
  text-align: center;
  padding: 50px 0;
  margin-top: 40px;
}

.features-title {
  font-size: 26px;
  color: #333;
  margin-bottom: 30px;
}

.features-grid {
  display: flex;
  justify-content: space-around;
  gap: 30px;
}

.feature-item {
  flex: 1;
  max-width: 300px;
  padding: 20px;
  /* background: #f9f9f9; */
  border-radius: 8px;
  text-align: left;
}

.feature-item h3 {
  font-size: 20px;
  color: #333;
  margin-top: 20px;
}

.feature-item p {
  font-size: 16px;
  color: #666;
  margin-top: 10px;
}

.button-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, auto));
  gap: 20px;
  justify-items: center;
  width: 100%;
}

.condition-button {
  color: #f0f0f0; /* 字体颜色变为浅灰色 */
  font-weight: 900; /* 字体加粗 */
  border-radius: 5px;
  padding: 10px 20px;
  font-size: 14px;
  width: 100%;
  text-align: center;
  white-space: nowrap; /* 禁止换行 */
  overflow: hidden; /* 超出部分隐藏 */
  text-overflow: ellipsis; /* 显示省略号 */
  display: inline-block; /* 确保按钮是行内块级元素 */
  text-transform: none; /* 禁止按钮文本自动大写 */
}

/* 确保 fade-enter 和 fade-leave 的样式正确，并且与 transition 组件的 name="fade" 一致 */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.fade-enter, .fade-leave-to /* .fade-leave-active in <2.1.8 */ {
  opacity: 0;
  transform: translateY(20px);
}

/* features-container 的初始样式 */
.features-container {
  opacity: 1;
  /* transform: translateY(20px); */
  transition: opacity 0.5s ease, transform 0.5s ease;
}

/* 显示时的动画效果 */
.features-container.fade-enter-active {
  opacity: 1;
  transform: translateY(0);
}

.features-container.fade-leave-active {
  opacity: 0;
  transform: translateY(20px);
}


</style>
