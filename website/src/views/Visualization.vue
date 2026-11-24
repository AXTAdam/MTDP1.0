<script lang="ts"> 
import { defineComponent, onMounted } from 'vue';
import echarts from "../../echarts";

// 通用初始化函数
const initChart = (el: HTMLElement | null, option: any) => {
  if (el) {
    const chart = echarts.init(el);
    option && chart.setOption(option);
  }
};

// 公共配置提取（保留供将来重构使用）
// TODO: 使用此配置重构所有图表，减少代码重复
/*
const commonPieOptions = {
  backgroundColor: '#f9f9f9',
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(50, 50, 50, 0.8)',
    borderColor: '#ccc',
    borderWidth: 1,
    textStyle: { color: '#fff' },
    formatter: '{a} <br/>{b}: {c} ({d}%)',
  },
  legend: {
    type: 'scroll',
    orient: 'vertical',
    right: 10,
    top: 20,
    bottom: 20,
    textStyle: { fontSize: 12, color: '#333' },
    itemWidth: 14,
    itemHeight: 14,
    itemGap: 10,
  },
  series: [{
    type: 'pie',
    radius: ['40%', '70%'],
    center: ['50%', '50%'],
    avoidLabelOverlap: false,
    itemStyle: {
      borderRadius: 10,
      borderColor: '#f9f9f9',
      borderWidth: 2,
      shadowColor: 'rgba(0, 0, 0, 0.15)',
      shadowBlur: 10,
      shadowOffsetX: 0,
      shadowOffsetY: 5,
    },
    label: {
      show: true,
      position: 'outside',
      formatter: '{b}\n{c} ({d}%)',
      color: '#333',
      fontSize: 12,
      fontWeight: 'normal',
      lineHeight: 16,
    },
    labelLine: {
      show: true,
      length: 20,
      length2: 15,
      smooth: 0.5,
      lineStyle: { color: '#aaa', width: 1 },
    },
    emphasis: {
      label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#000' },
      itemStyle: { shadowBlur: 20, shadowColor: 'rgba(0, 0, 0, 0.25)' },
    },
  }],
};
*/

export default defineComponent({
  setup() {
    onMounted(async () => {
      try {
        const treeJson = await fetch(`${import.meta.env.BASE_URL}data/tree_data.json`).then(res => res.json());

      const option = {
        title:{
          text: 'Disease Distribution in Music Therapy Literature Within the Database',
        },
        backgroundColor: '#f9f9f9', // 设置背景颜色，提升整体观感
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(50, 50, 50, 0.8)', // 更改提示框背景颜色
          borderColor: '#ccc', // 提示框边框颜色
          borderWidth: 1,
          textStyle: {
            color: '#fff' // 提示框文字颜色
          },
          formatter: '{a} <br/>{b}: {c} ({d}%)' // 提示框格式化
        },
        legend: {
          type: 'scroll',
          orient: 'vertical',
          right: 10,
          top: 20,
          bottom: 20,
          textStyle: {
            fontSize: 12,
            color: '#333' // 图例文字颜色
          },
          itemWidth: 14, // 图例标记的宽度
          itemHeight: 14, // 图例标记的高度
          itemGap: 10 // 图例项之间的间隔
        },
        series: [
          {
            name: 'Disease (Primary Category)', // 名称修正
            type: 'pie',
            radius: ['40%', '70%'], // 外环和内环半径
            center: ['50%', '50%'], // 饼图位置
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#f9f9f9',
              borderWidth: 2,
              shadowColor: 'rgba(0, 0, 0, 0.15)', // 阴影效果
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowOffsetY: 5
            },
            color: [
              '#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272',
              '#fc8452', '#9a60b4', '#ea7ccc'
            ], // 自定义颜色方案
            label: {
              show: true,
              position: 'outside',
              formatter: '{b}\n{c} ({d}%)', // 标签格式化
              color: '#333', // 标签文字颜色
              fontSize: 12, // 标签文字大小
              fontWeight: 'normal', // 标签文字权重
              lineHeight: 16 // 行高
            },
            labelLine: {
              show: true, // 显示引导线
              length: 20, // 引导线第一段长度
              length2: 15, // 引导线第二段长度
              smooth: 0.5, // 引导线平滑度
              lineStyle: {
                color: '#aaa', // 引导线颜色
                width: 1 // 引导线宽度
              }
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 14,
                fontWeight: 'bold',
                color: '#000'
              },
              itemStyle: {
                shadowBlur: 20,
                shadowColor: 'rgba(0, 0, 0, 0.25)' // 强调样式阴影
              }
            },
            data: [{'value': 11, 'name': "Alzheimer's disease"},
 {'value': 26, 'name': 'Dementia'},
 {'value': 1, 'name': 'Stroke'},
 {'value': 6, 'name': 'Depressive Disorders'},
 {'value': 7, 'name': 'Anxiety Disorders'},
 {'value': 7, 'name': 'Audiological Disorders'},
 {'value': 7, 'name': 'Autism spectrum disorder (ASD)'},
 {'value': 6, 'name': 'Cardiovascular Diseases'},
 {'value': 1, 'name': 'Cataract'},
 {'value': 5, 'name': 'Cerebral Palsy'},
 {'value': 12, 'name': 'Cerebrovascular diseases'},
 {'value': 1, 'name': 'Chronic Fatigue Syndromes'},
 {'value': 1, 'name': 'Functional Somatic Syndromes'},
 {'value': 2, 'name': 'Chronic Pain'},
 {'value': 5, 'name': 'Neurocognitive Disorders'},
 {'value': 5, 'name': 'Hypertension'},
 {'value': 3, 'name': 'Developmental Disorders'},
 {'value': 2,
  'name': 'Diseases of the musculoskeletal system and connective tissue'},
 {'value': 3, 'name': 'Disorders of consciousness (DoC)'},
 {'value': 1, 'name': 'Epilepsy'},
 {'value': 1, 'name': 'Feeding and Eating Disorders'},
 {'value': 1, 'name': 'Fibrosis and cirrhosis of liver'},
 {'value': 2, 'name': 'Gastrointestinal Diseases'},
 {'value': 1, 'name': 'Nephrological Diseases'},
 {'value': 4, 'name': 'Genetic Disorders'},
 {'value': 9, 'name': 'Respiratory Diseases'},
 {'value': 1, 'name': 'Glaucoma'},
 {'value': 1, 'name': 'Infertility'},
 {'value': 12, 'name': 'Injuries'},
 {'value': 4, 'name': 'Kidney Disease'},
 {'value': 3, 'name': 'Neurodevelopmental Disorders'},
 {'value': 1, 'name': 'Neurological Disease'},
 {'value': 3, 'name': 'Neurological Disorders'},
 {'value': 1, 'name': 'Obsessive-Compulsive and Related Disorders'},
 {'value': 32, 'name': 'Oncology'},
 {'value': 6, 'name': 'Hematologic Diseases'},
 {'value': 2, 'name': 'Pain'},
 {'value': 8, 'name': 'Parkinson’s disease'},
 {'value': 1, 'name': 'Premature Birth'},
 {'value': 10, 'name': 'Psychotic Disorders'},
 {'value': 10, 'name': 'Rheumatic Diseases'},
 {'value': 10, 'name': 'Chronic Pain Syndromes'},
 {'value': 1, 'name': 'Schizophrenia Spectrum and Other Psychotic Disorders'},
 {'value': 6, 'name': 'Sequelae of cerebrovascular disease'},
 {'value': 1, 'name': 'Hemiplegia and hemiparesis'},
 {'value': 1, 'name': 'Trauma- and Stressor-Related Disorders'},
 {'value': 2, 'name': 'Urolithiasis'},
 {'value': 1, 'name': 'Vascular Diseases'},
 {'value': 1, 'name': 'acute myocardial infarction (AMI)'}].sort((a, b) => b.value - a.value)

          }
        ]
      };

      const option2 = {
        title:{
          text: 'Distribution of Combined Therapies with Conventional Treatment in Music Therapy Literature',
        },
        backgroundColor: '#f9f9f9', // 设置背景颜色，提升整体观感
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(50, 50, 50, 0.8)', // 更改提示框背景颜色
          borderColor: '#ccc', // 提示框边框颜色
          borderWidth: 1,
          textStyle: {
            color: '#f9f9f9' // 提示框文字颜色
          },
          formatter: '{a} <br/>{b}: {c} ({d}%)' // 提示框格式化
        },
        legend: {
          type: 'scroll',
          orient: 'vertical',
          right: 10,
          top: 20,
          bottom: 20,
          textStyle: {
            fontSize: 12,
            color: '#333' // 图例文字颜色
          },
          itemWidth: 14, // 图例标记的宽度
          itemHeight: 14, // 图例标记的高度
          itemGap: 10 // 图例项之间的间隔
        },
        series: [
          {
            name: 'Combined Therapies with Conventional Treatment', // 名称修正
            type: 'pie',
            radius: ['40%', '70%'], // 外环和内环半径
            center: ['50%', '50%'], // 饼图位置
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#f9f9f9',
              borderWidth: 2,
              shadowColor: 'rgba(0, 0, 0, 0.15)', // 阴影效果
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowOffsetY: 5
            },
            color: [
              '#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272',
              '#fc8452', '#9a60b4', '#ea7ccc'
            ], // 自定义颜色方案
            label: {
              show: true,
              position: 'outside',
              formatter: '{b}\n{c} ({d}%)', // 标签格式化
              color: '#333', // 标签文字颜色
              fontSize: 12, // 标签文字大小
              fontWeight: 'normal', // 标签文字权重
              lineHeight: 16 // 行高
            },
            labelLine: {
              show: true, // 显示引导线
              length: 20, // 引导线第一段长度
              length2: 15, // 引导线第二段长度
              smooth: 0.5, // 引导线平滑度
              lineStyle: {
                color: '#aaa', // 引导线颜色
                width: 1 // 引导线宽度
              }
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 14,
                fontWeight: 'bold',
                color: '#000'
              },
              itemStyle: {
                shadowBlur: 20,
                shadowColor: 'rgba(0, 0, 0, 0.25)' // 强调样式阴影
              }
            },
            data: [{'value': 70, 'name': 'Surgical Therapy'}, {'value': 40, 'name': 'Other Therapy'}, {'value': 31, 'name': 'Rehabilitation Therapy'}, {'value': 31, 'name': 'Standard of Care'}, {'value': 30, 'name': 'Medication Therapy'}, {'value': 14, 'name': 'Physical Therapy'}, {'value': 14, 'name': 'Procedure'}, {'value': 7, 'name': 'Chemotherapy'}, {'value': 5, 'name': 'Radiation Therapy'}, {'value': 1, 'name': 'etoposide combination therapy with either cisplatin or carboplatin'}, {'value': 1, 'name': 'Psysical Therapy'}]
          }
        ]
      };

      const option3 = {
        title:{
          text: 'Distribution of Combined Therapies with Conventional Treatment in Music Therapy Literature',
        },
        backgroundColor: '#f9f9f9', // 设置背景颜色，提升整体观感
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(50, 50, 50, 0.8)', // 更改提示框背景颜色
          borderColor: '#ccc', // 提示框边框颜色
          borderWidth: 1,
          textStyle: {
            color: '#f9f9f9' // 提示框文字颜色
          },
          formatter: '{a} <br/>{b}: {c} ({d}%)' // 提示框格式化
        },
        legend: {
          type: 'scroll',
          orient: 'vertical',
          right: 10,
          top: 20,
          bottom: 20,
          textStyle: {
            fontSize: 12,
            color: '#333' // 图例文字颜色
          },
          itemWidth: 14, // 图例标记的宽度
          itemHeight: 14, // 图例标记的高度
          itemGap: 10 // 图例项之间的间隔
        },
        series: [
          {
            name: 'Combined Therapies with Conventional Treatment', // 名称修正
            type: 'pie',
            radius: ['40%', '70%'], // 外环和内环半径
            center: ['50%', '50%'], // 饼图位置
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#f9f9f9',
              borderWidth: 2,
              shadowColor: 'rgba(0, 0, 0, 0.15)', // 阴影效果
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowOffsetY: 5
            },
            color: [
              '#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272',
              '#fc8452', '#9a60b4', '#ea7ccc'
            ], // 自定义颜色方案
            label: {
              show: true,
              position: 'outside',
              formatter: '{b}\n{c} ({d}%)', // 标签格式化
              color: '#333', // 标签文字颜色
              fontSize: 12, // 标签文字大小
              fontWeight: 'normal', // 标签文字权重
              lineHeight: 16 // 行高
            },
            labelLine: {
              show: true, // 显示引导线
              length: 20, // 引导线第一段长度
              length2: 15, // 引导线第二段长度
              smooth: 0.5, // 引导线平滑度
              lineStyle: {
                color: '#aaa', // 引导线颜色
                width: 1 // 引导线宽度
              }
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 14,
                fontWeight: 'bold',
                color: '#000'
              },
              itemStyle: {
                shadowBlur: 20,
                shadowColor: 'rgba(0, 0, 0, 0.25)' // 强调样式阴影
              }
            },
            data: [{'value': 70, 'name': 'Surgical Therapy'}, {'value': 40, 'name': 'Other Therapy'}, {'value': 31, 'name': 'Rehabilitation Therapy'}, {'value': 31, 'name': 'Standard of Care'}, {'value': 30, 'name': 'Medication Therapy'}, {'value': 14, 'name': 'Physical Therapy'}, {'value': 14, 'name': 'Procedure'}, {'value': 7, 'name': 'Chemotherapy'}, {'value': 5, 'name': 'Radiation Therapy'}, {'value': 1, 'name': 'etoposide combination therapy with either cisplatin or carboplatin'},{'value': 1, 'name': 'Psysical Therapy'}]
          }
        ]
      };

      const option4 = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        legend: {},
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: [
              29991131, 16618375, 19628939, 31142196, 26483829, 30072173, 28619985,
              28138867, 25916420, 30271375, 27532880, 24020037, 26000622, 24904358,
              33341022, 33946687, 10845352, 31081485, 26858628, 26987751, 26380242,
              34567544, 18592368, 32950853, 25099983, 33285746, 34041615, 34134947,
              21933563, 20386063, 26331434, 25181938, 21978087, 27838685, 25224125,
              28775679, 35813784, 25745385, 34477246, 25721305, 15840076, 23689789,
              21323778, 30897585, 17077429, 27654229, 24280478, 26522499, 31642408,
              32891292, 33657970, 31427898, 30012391, 30249121, 28260913, 30222176,
              34828484, 27146798, 31598509, 33152443, 23108015, 27670863, 26245724,
              32056820, 12173164, 30260780, 22397390, 14622675, 16897144, 33280783,
              30072130, 35285439, 36650441, 31799291, 20498613, 33288333, 35347418,
              27942868, 24469862, 25045035, 15327343, 31977888, 31879625, 26573456,
              29484877, 33590470, 20112480, 28937272, 32106559, 36148124, 32337122,
              30770536, 22207250, 16835556, 32181048, 36031855, 29570546, 35645134,
              32296470, 23493927, 32405474, 34658886, 29167742, 17636513, 32888828,
              31523022, 18298503, 29471206, 24411681, 16287051, 35150494, 25227477,
              26573448, 36589598, 26910438, 26056862, 22903909, 26066780, 32859801,
              34558534, 31038430, 14669295, 27863609, 26543350, 36879223, 24256453,
              24980265, 31744526, 35435875, 31116262, 33664158, 29253180, 24668261,
              33549732, 29345398, 12920428, 35369398, 24280479, 23953858, 26339666,
              33798055, 32493872, 32393300, 32604430, 18005804, 26835471, 36862883,
              28816136, 21275334, 34942921, 21385249, 31320504, 24731896, 25029946,
              20510947, 36335480, 33918724, 32997813, 33370739, 21185725, 27437724,
              17919155, 27430941, 31184266, 29454656, 36862891, 32432550, 23857075,
              35415565, 36643242, 23705344, 31671873, 17878794, 35210504,
              27592520, 25146063, 21474494, 31750726, 26424362, 33818166, 33396496,
              36247036, 35432107, 27802233, 23621805, 23298693, 18525288, 17997623,
              32428636, 23639952, 22815078, 35203894, 20672256
            ]
          }
        ],
        yAxis: [
          {
            type: 'value'
          }
        ],
        series: [
          {
            name: 'Age',
            type: 'bar',
            emphasis: {
              focus: 'series'
            },
            data: [
              68, 71, 85, 83, 78, 75, 62, 70, 50, 63, 59, 50, 52, 65, 61, 67, 62, 74,
              63, 67, 8, 35, 51, 4, 64, 25, 54, 50, 25, 8, 53, 47, 44, 55, 45, 47, 47,
              43, 2, 63, 69, 59, 45, 64, 35, 0, 52, 70, 41, 42, 41, 66, 51, 62, 75,
              54, 0, 50, 54, 54, 51, 53, 43, 54, 61, 0, 56, 58, 66, 64, 67, 45, 57,
              48, 41, 9, 33, 32, 17, 43, 29, 51, 17, 38, 0, 12, 8, 74, 72, 58, 61, 67,
              68, 69, 62, 0, 60, 37, 33, 57, 57, 67, 58, 57, 22, 31, 30, 31, 24, 32,
              31, 25, 22, 26, 48, 42, 34, 18, 30, 39, 57, 53, 61, 55, 11, 0, 68, 0,
              52, 15, 51, 32, 33, 48, 67, 61, 64, 49, 43, 56, 7, 52, 53, 55, 0, 56,
              49, 58, 8, 59, 50, 45, 39, 0, 32, 48, 50, 39, 26, 8, 62, 36, 13, 35, 52,
              46, 43, 78, 58, 11, 9, 0, 5, 57, 75, 75, 35, 48, 43, 0, 31, 0, 18,
              76, 81, 65, 84, 74, 71, 82, 87, 73, 82
            ]
          },
          {
            name: 'Sample Size',
            type: 'bar',
            color: '#F3B6E3',
            barWidth: 5,
            data: [
              298, 38, 30, 12, 20, 65, 123, 38, 33, 35, 17, 21, 20, 28, 60, 32, 32,
              75, 55, 27, 27, 15, 13, 22, 52, 80, 100, 160, 120, 40, 60, 170, 120, 50,
              290, 64, 90, 63, 75, 66, 64, 286, 60, 80, 81, 70, 80, 68, 39, 30, 38,
              100, 120, 24, 99, 23, 65, 66, 60, 87, 55, 35, 37, 112, 32, 154, 76, 45,
              83, 64, 161, 94, 86, 12, 31, 30, 62, 100, 113, 19, 20, 30, 50, 34, 18,
              18, 60, 45, 24, 90, 57, 32, 62, 12, 36, 90, 163, 70, 59, 60, 41, 243,
              90, 60, 150, 120, 236, 409, 141, 64, 198, 156, 90, 105, 89, 30, 17, 30,
              18, 26, 35, 69, 130, 41, 36, 99, 114, 120, 61, 91, 15, 40, 121, 100, 60,
              198, 40, 100, 40, 64, 50, 86, 99, 222, 66, 60, 150, 78, 11, 60, 98, 157,
              80, 232, 100, 200, 43, 29, 120, 23, 30, 37, 100, 36, 199, 82, 81, 42,
              50, 128, 36, 98, 69, 40, 64, 24, 79, 43, 20, 240, 16, 70, 71, 64,
              42, 39, 59, 17, 60, 100, 51, 60, 100
            ],
            emphasis: {
              focus: 'series'
            },
            markLine: {
              lineStyle: {
                type: 'dashed'
              },
              data: [[{ type: 'min' }, { type: 'max' }]]
            }
          },
          {
            name: 'Male',
            type: 'bar',
            color: '#73C0DE',
            stack: 'female',
            barWidth: 5,
            emphasis: {
              focus: 'series'
            },
            data: [
              118, 0, 8, 5, 6, 33, 69, 16, 26, 26, 10, 15, 14, 12, 18, 10, 23, 46, 30,
              39, 14, 8, 11, 0, 9, 0, 61, 0, 0, 25, 35, 0, 0, 34, 200, 26, 54, 24, 43,
              48, 46, 179, 32, 52, 60, 49, 59, 15, 23, 64, 22, 38, 42, 15, 36, 0, 42,
              42, 35, 19, 2, 2, 2, 29, 17, 58, 22, 36, 48, 46, 156, 32, 50, 6, 24, 26,
              0, 55, 0, 7, 6, 19, 0, 11, 0, 9, 26, 0, 13, 51, 19, 9, 17, 4, 13, 0, 92,
              54, 38, 26, 26, 115, 56, 20, 82, 56, 0, 0, 0, 0, 0, 0, 0, 0, 54, 3, 7,
              6, 15, 21, 15, 32, 64, 14, 23, 42, 49, 0, 35, 56, 13, 27, 0, 0, 30, 193,
              40, 52, 12, 41, 27, 42, 54, 109, 48, 33, 127, 27, 6, 0, 33, 69, 44, 0,
              55, 74, 19, 0, 98, 13, 13, 20, 46, 22, 94, 0, 57, 26, 24, 65, 18, 0, 0,
              24, 42, 11, 17, 10, 4, 175, 0, 41, 34, 24, 31, 7, 9, 61, 25, 47,
              10, 24, 47
            ]
          },
          {
            name: 'Female',
            type: 'bar',
            stack: 'Search Engine',
            emphasis: {
              focus: 'series'
            },
            data: []
          }
        ]
      };

      const option5 = {
        title:{
          text: 'Distribution of Combined Therapies with Conventional Treatment in Music Therapy Literature',
        },
        backgroundColor: '#f9f9f9', // 设置背景颜色，提升整体观感
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(50, 50, 50, 0.8)', // 更改提示框背景颜色
          borderColor: '#ccc', // 提示框边框颜色
          borderWidth: 1,
          textStyle: {
            color: '#f9f9f9' // 提示框文字颜色
          },
          formatter: '{b}: {c}' // 提示框格式化
        },
        legend: {
          type: 'scroll',
          orient: 'vertical',
          right: 10,
          top: 20,
          bottom: 20,
          textStyle: {
            fontSize: 12,
            color: '#333' // 图例文字颜色
          },
          itemWidth: 14, // 图例标记的宽度
          itemHeight: 14, // 图例标记的高度
          itemGap: 10 // 图例项之间的间隔
        },
        series: {
          name: 'Access From',
          type: "sankey",
          layout: "none",
          emphasis: {
            focus: "adjacency"
          },
          data: [
      {
        name: "Listening to Music"
      },
      {
        name: "Multimodal Combination (Combining Various Forms of Music Therapy)"
      },
      {
        name: "Dementia"
      },
      {
        name: "Obsessive-Compulsive and Related Disorders"
      },
      {
        name: "Functional Somatic Syndromes"
      },
      {
        name: "Chronic Pain"
      },
      {
        name: "Feeding and Eating Disorders"
      },
      {
        name: "Neurological Disease"
      },
      {
        name: "Autism spectrum disorder (ASD)"
      },
      {
        name: "Neurological Disorders"
      },
      {
        name: "Instrument Playing"
      },
      {
        name: "Singing"
      },
      {
        name: "Chronic Fatigue Syndromes"
      },
      {
        name: "Epilepsy"
      },
      {
        name: "Genetic Disorders"
      },
      {
        name: "Alzheimer's disease"
      },
      {
        name: "Music Composition"
      },
      {
        name: "Neurodevelopmental Disorders"
      },
      {
        name: "Glaucoma"
      },
      {
        name: "Neurocognitive Disorders"
      },
      {
        name: "Pain"
      },
      {
        name: "Improvisation"
      },
      {
        name: "Cerebrovascular diseases"
      },
      {
        name: "Gastrointestinal Diseases"
      },
      {
        name: "Infertility"
      },
      {
        name: "Dancing/Movement"
      },
      {
        name: "Injuries"
      },
      {
        name: "Oncology"
      },
      {
        name: "Music Training"
      },
      {
        name: "Cardiovascular Diseases"
      },
      {
        name: "Audiological Disorders"
      },
      {
        name: "Respiratory Diseases"
      },
      {
        name: "Chronic Pain Syndromes"
      },
      {
        name: "Nephrological Diseases"
      },
      {
        name: "Cataract"
      },
      {
        name: "Hypertension"
      },
      {
        name: "Parkinson\u2019s disease"
      },
      {
        name: "Vascular Diseases"
      },
      {
        name: "Other Methods"
      },
      {
        name: "Specialized Music Therapy Techniques"
      },
      {
        name: "Disorders of consciousness (DoC)"
      },
      {
        name: "Sequelae of cerebrovascular disease"
      },
      {
        name: "Stroke"
      },
      {
        name: "Hematologic Diseases"
      },
      {
        name: "Kidney Disease"
      },
      {
        name: "Anxiety Disorders"
      },
      {
        name: "Trauma- and Stressor-Related Disorders"
      },
      {
        name: "Psychotic Disorders"
      },
      {
        name: "Developmental Disorders"
      },
      {
        name: "acute myocardial infarction (AMI)"
      },
      {
        name: "Depressive Disorders"
      },
      {
        name: "Premature Birth"
      },
      {
        name: "Hemiplegia and hemiparesis"
      },
      {
        name: "Diseases of the musculoskeletal system and connective tissue"
      },
      {
        name: "Listening to Music(Live Performance)"
      },
      {
        name: "Rheumatic Diseases"
      },
      {
        name: "Fibrosis and cirrhosis of liver"
      },
      {
        name: "Urolithiasis"
      },
      {
        name: "Schizophrenia Spectrum and Other Psychotic Disorders"
      },
      {
        name: "Cerebral Palsy"
      }
          ],
          links: [
            {
              source: "Alzheimer's disease",
              target: "Music Training",
              value: 1
            },
            {
              source: "Alzheimer's disease",
              target: "Other Methods",
              value: 2
            },
            {
              source: "Alzheimer's disease",
              target: "Specialized Music Therapy Techniques",
              value: 2
            },
            {
              source: "Alzheimer's disease",
              target: "Listening to Music",
              value: 5
            },
            {
              source: "Alzheimer's disease",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 3
            },
            {
              source: "Alzheimer's disease",
              target: "Singing",
              value: 2
            },
            {
              source: "Alzheimer's disease",
              target: "N",
              value: 1
            },
            {
              source: "Dementia",
              target: "Instrument Playing",
              value: 1
            },
            {
              source: "Dementia",
              target: "Other Methods",
              value: 1
            },
            {
              source: "Dementia",
              target: "Specialized Music Therapy Techniques",
              value: 5
            },
            {
              source: "Dementia",
              target: "Listening to Music",
              value: 6
            },
            {
              source: "Dementia",
              target: "Listening to Music(Live Performance)",
              value: 1
            },
            {
              source: "Dementia",
              target: "Music Composition",
              value: 1
            },
            {
              source: "Dementia",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 4
            },
            {
              source: "Dementia",
              target: "N",
              value: 9
            },
            {
              source: "Stroke",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Depressive Disorders",
              target: "Instrument Playing",
              value: 1
            },
            {
              source: "Depressive Disorders",
              target: "Other Methods",
              value: 1
            },
            {
              source: "Depressive Disorders",
              target: "Improvisation",
              value: 1
            },
            {
              source: "Depressive Disorders",
              target: "Listening to Music",
              value: 3
            },
            {
              source: "Depressive Disorders",
              target: "N",
              value: 2
            },
            
            {
              source: "Anxiety Disorders",
              target: "Other Methods",
              value: 1
            },
            {
              source: "Anxiety Disorders",
              target: "Specialized Music Therapy Techniques",
              value: 1
            },
            {
              source: "Anxiety Disorders",
              target: "Listening to Music",
              value: 4
            },
            
            {
              source: "Audiological Disorders",
              target: "Specialized Music Therapy Techniques",
              value: 3
            },
            {
              source: "Audiological Disorders",
              target: "Listening to Music",
              value: 5
            },
            {
              source: "Autism spectrum disorder (ASD)",
              target: "Dancing/Movement",
              value: 1
            },
            {
              source: "Autism spectrum disorder (ASD)",
              target: "Instrument Playing",
              value: 1
            },
            {
              source: "Autism spectrum disorder (ASD)",
              target: "Music Training",
              value: 2
            },
            {
              source: "Autism spectrum disorder (ASD)",
              target: "Other Methods",
              value: 2
            },
            {
              source: "Autism spectrum disorder (ASD)",
              target: "Improvisation",
              value: 1
            },
            {
              source: "Autism spectrum disorder (ASD)",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Autism spectrum disorder (ASD)",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Autism spectrum disorder (ASD)",
              target: "Singing",
              value: 1
            },
            {
              source: "Cardiovascular Diseases",
              target: "Specialized Music Therapy Techniques",
              value: 1
            },
            {
              source: "Cardiovascular Diseases",
              target: "Listening to Music",
              value: 3
            },
            {
              source: "Cataract",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Cerebral Palsy",
              target: "Instrument Playing",
              value: 1
            },
            {
              source: "Cerebral Palsy",
              target: "Music Training",
              value: 1
            },
            {
              source: "Cerebral Palsy",
              target: "Other Methods",
              value: 1
            },
            {
              source: "Cerebral Palsy",
              target: "Improvisation",
              value: 1
            },
            {
              source: "Cerebral Palsy",
              target: "Specialized Music Therapy Techniques",
              value: 2
            },
            {
              source: "Cerebral Palsy",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Cerebrovascular diseases",
              target: "Instrument Playing",
              value: 3
            },
            {
              source: "Cerebrovascular diseases",
              target: "Music Training",
              value: 2
            },
            {
              source: "Cerebrovascular diseases",
              target: "Other Methods",
              value: 2
            },
            {
              source: "Cerebrovascular diseases",
              target: "Improvisation",
              value: 1
            },
            {
              source: "Cerebrovascular diseases",
              target: "Specialized Music Therapy Techniques",
              value: 5
            },
            {
              source: "Cerebrovascular diseases",
              target: "Singing",
              value: 2
            },
            {
              source: "Chronic Fatigue Syndromes",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Functional Somatic Syndromes",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Chronic Pain",
              target: "Specialized Music Therapy Techniques",
              value: 2
            },
            {
              source: "Neurocognitive Disorders",
              target: "Other Methods",
              value: 1
            },
            {
              source: "Neurocognitive Disorders",
              target: "Specialized Music Therapy Techniques",
              value: 2
            },
            {
              source: "Neurocognitive Disorders",
              target: "Listening to Music",
              value: 2
            },
            {
              source: "Hypertension",
              target: "Other Methods",
              value: 1
            },
            {
              source: "Hypertension",
              target: "Specialized Music Therapy Techniques",
              value: 1
            },
            {
              source: "Hypertension",
              target: "Listening to Music",
              value: 2
            },
            {
              source: "Developmental Disorders",
              target: "Listening to Music",
              value: 2
            },
            {
              source: "Developmental Disorders",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Diseases of the musculoskeletal system and connective tissue",
              target: "Listening to Music",
              value: 2
            },
            {
              source: "Disorders of consciousness (DoC)",
              target: "Listening to Music",
              value: 2
            },
            {
              source: "Disorders of consciousness (DoC)",
              target: "N",
              value: 1
            },
            {
              source: "Epilepsy",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Feeding and Eating Disorders",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Fibrosis and cirrhosis of liver",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Gastrointestinal Diseases",
              target: "Instrument Playing",
              value: 1
            },
            {
              source: "Gastrointestinal Diseases",
              target: "Specialized Music Therapy Techniques",
              value: 1
            },
            {
              source: "Gastrointestinal Diseases",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Nephrological Diseases",
              target: "Specialized Music Therapy Techniques",
              value: 1
            },
            {
              source: "Genetic Disorders",
              target: "Specialized Music Therapy Techniques",
              value: 2
            },
            {
              source: "Genetic Disorders",
              target: "Listening to Music",
              value: 2
            },
            {
              source: "Respiratory Diseases",
              target: "Instrument Playing",
              value: 2
            },
            {
              source: "Respiratory Diseases",
              target: "Music Training",
              value: 1
            },
            {
              source: "Respiratory Diseases",
              target: "Other Methods",
              value: 2
            },
            {
              source: "Respiratory Diseases",
              target: "Listening to Music",
              value: 4
            },
            {
              source: "Respiratory Diseases",
              target: "Listening to Music(Live Performance)",
              value: 1
            },
            {
              source: "Respiratory Diseases",
              target: "Singing",
              value: 1
            },
            {
              source: "Respiratory Diseases",
              target: "N",
              value: 1
            },
            {
              source: "Glaucoma",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Infertility",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Injuries",
              target: "Instrument Playing",
              value: 1
            },
            {
              source: "Injuries",
              target: "Specialized Music Therapy Techniques",
              value: 3
            },
            {
              source: "Injuries",
              target: "Listening to Music",
              value: 4
            },
            {
              source: "Injuries",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Injuries",
              target: "Singing",
              value: 1
            },
            {
              source: "Kidney Disease",
              target: "Listening to Music",
              value: 3
            },
            {
              source: "Kidney Disease",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Neurodevelopmental Disorders",
              target: "Improvisation",
              value: 1
            },
            {
              source: "Neurodevelopmental Disorders",
              target: "Specialized Music Therapy Techniques",
              value: 2
            },
            {
              source: "Neurodevelopmental Disorders",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Neurological Disease",
              target: "Listening to Music(Live Performance)",
              value: 1
            },
            {
              source: "Neurological Disorders",
              target: "Music Training",
              value: 1
            },
            {
              source: "Neurological Disorders",
              target: "Improvisation",
              value: 1
            },
            {
              source: "Neurological Disorders",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Neurological Disorders",
              target: "Music Composition",
              value: 1
            },
            {
              source: "Neurological Disorders",
              target: "Singing",
              value: 1
            },
            {
              source: "Obsessive-Compulsive and Related Disorders",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Oncology",
              target: "Other Methods",
              value: 2
            },
            {
              source: "Oncology",
              target: "Improvisation",
              value: 2
            },
            {
              source: "Oncology",
              target: "Listening to Music",
              value: 15
            },
            {
              source: "Oncology",
              target: "Listening to Music(Live Performance)",
              value: 3
            },
            {
              source: "Oncology",
              target: "Music Composition",
              value: 1
            },
            {
              source: "Oncology",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 4
            },
            {
              source: "Hematologic Diseases",
              target: "Other Methods",
              value: 1
            },
            {
              source: "Hematologic Diseases",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Hematologic Diseases",
              target: "Listening to Music(Live Performance)",
              value: 1
            },
            {
              source: "Hematologic Diseases",
              target: "Music Composition",
              value: 1
            },
            {
              source: "Hematologic Diseases",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 2
            },
            {
              source: "Pain",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Instrument Playing",
              value: 1
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Music Training",
              value: 2
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Other Methods",
              value: 4
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Improvisation",
              value: 2
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Specialized Music Therapy Techniques",
              value: 2
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Listening to Music",
              value: 2
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Music Composition",
              value: 1
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Singing",
              value: 2
            },
            {
              source: "Premature Birth",
              target: "Specialized Music Therapy Techniques",
              value: 1
            },
            {
              source: "Psychotic Disorders",
              target: "Instrument Playing",
              value: 1
            },
            {
              source: "Psychotic Disorders",
              target: "Other Methods",
              value: 4
            },
            {
              source: "Psychotic Disorders",
              target: "Improvisation",
              value: 2
            },
            {
              source: "Psychotic Disorders",
              target: "Listening to Music",
              value: 2
            },
            {
              source: "Psychotic Disorders",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 3
            },
            {
              source: "Rheumatic Diseases",
              target: "Music Training",
              value: 1
            },
            {
              source: "Rheumatic Diseases",
              target: "Specialized Music Therapy Techniques",
              value: 2
            },
            {
              source: "Rheumatic Diseases",
              target: "Listening to Music",
              value: 6
            },
            {
              source: "Rheumatic Diseases",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Chronic Pain Syndromes",
              target: "Music Training",
              value: 1
            },
            {
              source: "Chronic Pain Syndromes",
              target: "Specialized Music Therapy Techniques",
              value: 2
            },
            {
              source: "Chronic Pain Syndromes",
              target: "Listening to Music",
              value: 6
            },
            {
              source: "Chronic Pain Syndromes",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Schizophrenia Spectrum and Other Psychotic Disorders",
              target: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              value: 1
            },
            {
              source: "Sequelae of cerebrovascular disease",
              target: "Instrument Playing",
              value: 1
            },
            {
              source: "Sequelae of cerebrovascular disease",
              target: "Music Training",
              value: 1
            },
            {
              source: "Sequelae of cerebrovascular disease",
              target: "Other Methods",
              value: 1
            },
            {
              source: "Sequelae of cerebrovascular disease",
              target: "Specialized Music Therapy Techniques",
              value: 1
            },
            {
              source: "Sequelae of cerebrovascular disease",
              target: "Singing",
              value: 1
            },
            {
              source: "Hemiplegia and hemiparesis",
              target: "Other Methods",
              value: 1
            },
            {
              source: "Hemiplegia and hemiparesis",
              target: "Singing",
              value: 1
            },
            {
              source: "Trauma- and Stressor-Related Disorders",
              target: "Specialized Music Therapy Techniques",
              value: 1
            },
            {
              source: "Urolithiasis",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "Vascular Diseases",
              target: "Listening to Music",
              value: 1
            },
            {
              source: "acute myocardial infarction (AMI)",
              target: "Listening to Music",
              value: 1
            }
          ]
        }
      };

      const option6 = {
        tooltip: {
          trigger: 'item',
          triggerOn: 'mousemove'
        },
        series: [
          {
            type: 'tree',

            data: [treeJson],

            top: '6%',
            bottom: '2%',

            layout: 'radial',

            symbol: 'emptyCircle',

            symbolSize: 7,

            initialTreeDepth: 3,

            animationDurationUpdate: 750,

            emphasis: {
              focus: 'descendant'
            }
          }
        ]
      }

      const option7 = {
        title:{
          text: 'Distribution of Combined Therapies with Conventional Treatment in Music Therapy Literature',
        },
        backgroundColor: '#f9f9f9', // 设置背景颜色，提升整体观感
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(50, 50, 50, 0.8)', // 更改提示框背景颜色
          borderColor: '#ccc', // 提示框边框颜色
          borderWidth: 1,
          textStyle: {
            color: '#f9f9f9' // 提示框文字颜色
          },
          formatter: '{a} <br/>{b}: {c} ({d}%)' // 提示框格式化
        },
        legend: {
          type: 'scroll',
          orient: 'vertical',
          right: 10,
          top: 20,
          bottom: 20,
          textStyle: {
            fontSize: 12,
            color: '#333' // 图例文字颜色
          },
          itemWidth: 14, // 图例标记的宽度
          itemHeight: 14, // 图例标记的高度
          itemGap: 10 // 图例项之间的间隔
        },
        series: {
          name: 'Access From',
          type: "sankey",
          layout: "none",
          emphasis: {
            focus: "adjacency"
          },
          data: [
      {
        name: "Radiation Therapy"
      },
      {
        name: "Chemotherapy"
      },
      {
        name: "Dementia"
      },
      {
        name: "Obsessive-Compulsive and Related Disorders"
      },
      {
        name: "Chronic Pain"
      },
      {
        name: "Surgical Therapy"
      },
      {
        name: "Feeding and Eating Disorders"
      },
      {
        name: "Neurological Disease"
      },
      {
        name: "Autism spectrum disorder (ASD)"
      },
      {
        name: "Neurological Disorders"
      },
      {
        name: "Epilepsy"
      },
      {
        name: "Standard of Care"
      },
      {
        name: "Genetic Disorders"
      },
      {
        name: "Procedure"
      },
      {
        name: "Alzheimer's disease"
      },
      {
        name: "Neurodevelopmental Disorders"
      },
      {
        name: "NA"
      },
      {
        name: "Psysical Therapy"
      },
      {
        name: "Glaucoma"
      },
      {
        name: "Neurocognitive Disorders"
      },
      {
        name: "Pain"
      },
      {
        name: "Physical Therapy"
      },
      {
        name: "Cerebrovascular diseases"
      },
      {
        name: "Gastrointestinal Diseases"
      },
      {
        name: "Infertility"
      },
      {
        name: "Injuries"
      },
      {
        name: "Rehabilitation Therapy"
      },
      {
        name: "Oncology"
      },
      {
        name: "Cardiovascular Diseases"
      },
      {
        name: "Audiological Disorders"
      },
      {
        name: "Respiratory Diseases"
      },
      {
        name: "Medication Therapy"
      },
      {
        name: "Chronic Pain Syndromes"
      },
      {
        name: "Nephrological Diseases"
      },
      {
        name: "Cataract"
      },
      {
        name: "Hypertension"
      },
      {
        name: "Parkinson\u2019s disease"
      },
      {
        name: "Vascular Diseases"
      },
      {
        name: "etoposide combination therapy with either cisplatin or carboplatin"
      },
      {
        name: "Disorders of consciousness (DoC)"
      },
      {
        name: "Hematologic Diseases"
      },
      {
        name: "Kidney Disease"
      },
      {
        name: "acute myocardial infarction (AMI)"
      },
      {
        name: "Anxiety Disorders"
      },
      {
        name: "Psychotic Disorders"
      },
      {
        name: "Developmental Disorders"
      },
      {
        name: "Depressive Disorders"
      },
      {
        name: "Diseases of the musculoskeletal system and connective tissue"
      },
      {
        name: "Rheumatic Diseases"
      },
      {
        name: "Other Therapy"
      },
      {
        name: "Fibrosis and cirrhosis of liver"
      },
      {
        name: "Urolithiasis"
      },
      {
        name: "Cerebral Palsy"
      }
          ],
          links: [
            {
              source: "Alzheimer's disease",
              target: "Medication Therapy",
              value: 2
            },
            {
              source: "Dementia",
              target: "Medication Therapy",
              value: 3
            },
            {
              source: "Dementia",
              target: "Other Therapy",
              value: 4
            },
            {
              source: "Dementia",
              target: "Standard of Care",
              value: 7
            },
            {
              source: "Dementia",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Dementia",
              target: "NA",
              value: 1
            },
            {
              source: "Depressive Disorders",
              target: "Medication Therapy",
              value: 2
            },
            {
              source: "Depressive Disorders",
              target: "Psysical Therapy",
              value: 1
            },
            {
              source: "Depressive Disorders",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Depressive Disorders",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Anxiety Disorders",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Anxiety Disorders",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Anxiety Disorders",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Audiological Disorders",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Autism spectrum disorder (ASD)",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Cardiovascular Diseases",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Cardiovascular Diseases",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Cardiovascular Diseases",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Cardiovascular Diseases",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Cataract",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Cerebral Palsy",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Cerebrovascular diseases",
              target: "Medication Therapy",
              value: 2
            },
            {
              source: "Cerebrovascular diseases",
              target: "Other Therapy",
              value: 6
            },
            {
              source: "Cerebrovascular diseases",
              target: "Rehabilitation Therapy",
              value: 4
            },
            {
              source: "Chronic Pain",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Chronic Pain",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Neurocognitive Disorders",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Neurocognitive Disorders",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Neurocognitive Disorders",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Hypertension",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Hypertension",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Developmental Disorders",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Diseases of the musculoskeletal system and connective tissue",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Disorders of consciousness (DoC)",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Disorders of consciousness (DoC)",
              target: "Rehabilitation Therapy",
              value: 2
            },
            {
              source: "Epilepsy",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Feeding and Eating Disorders",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Fibrosis and cirrhosis of liver",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Gastrointestinal Diseases",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Gastrointestinal Diseases",
              target: "NA",
              value: 1
            },
            {
              source: "Nephrological Diseases",
              target: "NA",
              value: 1
            },
            {
              source: "Genetic Disorders",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Genetic Disorders",
              target: "Physical Therapy",
              value: 2
            },
            {
              source: "Respiratory Diseases",
              target: "Physical Therapy",
              value: 2
            },
            {
              source: "Respiratory Diseases",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Respiratory Diseases",
              target: "Rehabilitation Therapy",
              value: 3
            },
            {
              source: "Respiratory Diseases",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Glaucoma",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Glaucoma",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Infertility",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Injuries",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Injuries",
              target: "Other Therapy",
              value: 4
            },
            {
              source: "Injuries",
              target: "Rehabilitation Therapy",
              value: 2
            },
            {
              source: "Injuries",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Kidney Disease",
              target: "Rehabilitation Therapy",
              value: 3
            },
            {
              source: "Kidney Disease",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Neurodevelopmental Disorders",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Neurodevelopmental Disorders",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Neurological Disease",
              target: "Chemotherapy",
              value: 1
            },
            {
              source: "Neurological Disorders",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Neurological Disorders",
              target: "Physical Therapy",
              value: 1
            },
            {
              source: "Neurological Disorders",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Obsessive-Compulsive and Related Disorders",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Oncology",
              target: "Chemotherapy",
              value: 4
            },
            {
              source: "Oncology",
              target: "Medication Therapy",
              value: 4
            },
            {
              source: "Oncology",
              target: "Other Therapy",
              value: 5
            },
            {
              source: "Oncology",
              target: "Standard of Care",
              value: 2
            },
            {
              source: "Oncology",
              target: "Surgical Therapy",
              value: 9
            },
            {
              source: "Oncology",
              target: "Procedure",
              value: 1
            },
            {
              source: "Oncology",
              target: "Radiation Therapy",
              value: 3
            },
            {
              source: "Oncology",
              target: "etoposide combination therapy with either cisplatin or carboplatin",
              value: 1
            },
            {
              source: "Hematologic Diseases",
              target: "Chemotherapy",
              value: 1
            },
            {
              source: "Hematologic Diseases",
              target: "Surgical Therapy",
              value: 3
            },
            {
              source: "Pain",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Medication Therapy",
              value: 2
            },
            {
              source: "Parkinson\u2019s disease",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Psychotic Disorders",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Psychotic Disorders",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Psychotic Disorders",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Psychotic Disorders",
              target: "Rehabilitation Therapy",
              value: 2
            },
            {
              source: "Rheumatic Diseases",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Rheumatic Diseases",
              target: "Physical Therapy",
              value: 2
            },
            {
              source: "Rheumatic Diseases",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Chronic Pain Syndromes",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Chronic Pain Syndromes",
              target: "Physical Therapy",
              value: 2
            },
            {
              source: "Chronic Pain Syndromes",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Urolithiasis",
              target: "Physical Therapy",
              value: 2
            },
            {
              source: "Vascular Diseases",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "acute myocardial infarction (AMI)",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "acute myocardial infarction (AMI)",
              target: "Standard of Care",
              value: 1
            }
          ]
        }
      };

      const option8 = {
        title:{
          text: 'Distribution of Combined Therapies with Conventional Treatment in Music Therapy Literature',
        },
        backgroundColor: '#f9f9f9', // 设置背景颜色，提升整体观感
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(50, 50, 50, 0.8)', // 更改提示框背景颜色
          borderColor: '#ccc', // 提示框边框颜色
          borderWidth: 1,
          textStyle: {
            color: '#f9f9f9' // 提示框文字颜色
          },
          formatter: '{a} <br/>{b}: {c} ({d}%)' // 提示框格式化
        },
        legend: {
          type: 'scroll',
          orient: 'vertical',
          right: 10,
          top: 20,
          bottom: 20,
          textStyle: {
            fontSize: 12,
            color: '#333' // 图例文字颜色
          },
          itemWidth: 14, // 图例标记的宽度
          itemHeight: 14, // 图例标记的高度
          itemGap: 10 // 图例项之间的间隔
        },
        series: {
          name: 'Access From',
          type: "sankey",
          layout: "none",
          emphasis: {
            focus: "adjacency"
          },
          data: [
      {
        name: "Radiation Therapy"
      },
      {
        name: "Chemotherapy"
      },
      {
        name: "Listening to Music"
      },
      {
        name: "Multimodal Combination (Combining Various Forms of Music Therapy)"
      },
      {
        name: "Surgical Therapy"
      },
      {
        name: "Instrument Playing"
      },
      {
        name: "Singing"
      },
      {
        name: "Standard of Care"
      },
      {
        name: "Procedure"
      },
      {
        name: "Music Composition"
      },
      {
        name: "Psysical Therapy"
      },
      {
        name: "NA"
      },
      {
        name: "Physical Therapy"
      },
      {
        name: "Improvisation"
      },
      {
        name: "Rehabilitation Therapy"
      },
      {
        name: "Music Training"
      },
      {
        name: "Medication Therapy"
      },
      {
        name: "Other Methods"
      },
      {
        name: "etoposide combination therapy with either cisplatin or carboplatin"
      },
      {
        name: "Specialized Music Therapy Techniques"
      },
      {
        name: "N"
      },
      {
        name: "Listening to Music(Live Performance)"
      },
      {
        name: "Other Therapy"
      }
          ],
          links: [
            {
              source: "Instrument Playing",
              target: "Medication Therapy",
              value: 2
            },
            {
              source: "Instrument Playing",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Instrument Playing",
              target: "Psysical Therapy",
              value: 1
            },
            {
              source: "Instrument Playing",
              target: "Standard of Care",
              value: 3
            },
            {
              source: "Instrument Playing",
              target: "Rehabilitation Therapy",
              value: 2
            },
            {
              source: "Music Training",
              target: "Other Therapy",
              value: 3
            },
            {
              source: "Music Training",
              target: "Physical Therapy",
              value: 2
            },
            {
              source: "Music Training",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Music Training",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Other Methods",
              target: "Chemotherapy",
              value: 1
            },
            {
              source: "Other Methods",
              target: "Medication Therapy",
              value: 2
            },
            {
              source: "Other Methods",
              target: "Other Therapy",
              value: 5
            },
            {
              source: "Other Methods",
              target: "Rehabilitation Therapy",
              value: 3
            },
            {
              source: "Other Methods",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Other Methods",
              target: "NA",
              value: 1
            },
            {
              source: "Other Methods",
              target: "Radiation Therapy",
              value: 1
            },
            {
              source: "Other Methods",
              target: "etoposide combination therapy with either cisplatin or carboplatin",
              value: 1
            },
            {
              source: "Improvisation",
              target: "Chemotherapy",
              value: 1
            },
            {
              source: "Improvisation",
              target: "Medication Therapy",
              value: 2
            },
            {
              source: "Improvisation",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "Improvisation",
              target: "Psysical Therapy",
              value: 1
            },
            {
              source: "Improvisation",
              target: "Standard of Care",
              value: 3
            },
            {
              source: "Improvisation",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "Improvisation",
              target: "Radiation Therapy",
              value: 1
            },
            {
              source: "Specialized Music Therapy Techniques",
              target: "Medication Therapy",
              value: 3
            },
            {
              source: "Specialized Music Therapy Techniques",
              target: "Other Therapy",
              value: 10
            },
            {
              source: "Specialized Music Therapy Techniques",
              target: "Physical Therapy",
              value: 1
            },
            {
              source: "Specialized Music Therapy Techniques",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Specialized Music Therapy Techniques",
              target: "Rehabilitation Therapy",
              value: 6
            },
            {
              source: "Specialized Music Therapy Techniques",
              target: "NA",
              value: 1
            },
            {
              source: "Listening to Music",
              target: "Chemotherapy",
              value: 3
            },
            {
              source: "Listening to Music",
              target: "Medication Therapy",
              value: 19
            },
            {
              source: "Listening to Music",
              target: "Other Therapy",
              value: 21
            },
            {
              source: "Listening to Music",
              target: "Physical Therapy",
              value: 11
            },
            {
              source: "Listening to Music",
              target: "Standard of Care",
              value: 22
            },
            {
              source: "Listening to Music",
              target: "Rehabilitation Therapy",
              value: 11
            },
            {
              source: "Listening to Music",
              target: "Surgical Therapy",
              value: 60
            },
            {
              source: "Listening to Music",
              target: "NA",
              value: 1
            },
            {
              source: "Listening to Music",
              target: "Procedure",
              value: 9
            },
            {
              source: "Listening to Music",
              target: "Radiation Therapy",
              value: 4
            },
            {
              source: "Listening to Music(Live Performance)",
              target: "Chemotherapy",
              value: 2
            },
            {
              source: "Listening to Music(Live Performance)",
              target: "Standard of Care",
              value: 2
            },
            {
              source: "Listening to Music(Live Performance)",
              target: "Rehabilitation Therapy",
              value: 2
            },
            {
              source: "Listening to Music(Live Performance)",
              target: "Surgical Therapy",
              value: 2
            },
            {
              source: "Listening to Music(Live Performance)",
              target: "Radiation Therapy",
              value: 1
            },
            {
              source: "Music Composition",
              target: "Standard of Care",
              value: 1
            },
            {
              source: "Music Composition",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              target: "Chemotherapy",
              value: 1
            },
            {
              source: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              target: "Medication Therapy",
              value: 5
            },
            {
              source: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              target: "Other Therapy",
              value: 3
            },
            {
              source: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              target: "Standard of Care",
              value: 3
            },
            {
              source: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              target: "Rehabilitation Therapy",
              value: 5
            },
            {
              source: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              target: "Surgical Therapy",
              value: 3
            },
            {
              source: "Multimodal Combination (Combining Various Forms of Music Therapy)",
              target: "etoposide combination therapy with either cisplatin or carboplatin",
              value: 1
            },
            {
              source: "Singing",
              target: "Medication Therapy",
              value: 1
            },
            {
              source: "Singing",
              target: "Other Therapy",
              value: 2
            },
            {
              source: "Singing",
              target: "Physical Therapy",
              value: 1
            },
            {
              source: "Singing",
              target: "Rehabilitation Therapy",
              value: 2
            },
            {
              source: "Singing",
              target: "Surgical Therapy",
              value: 1
            },
            {
              source: "N",
              target: "Other Therapy",
              value: 1
            },
            {
              source: "N",
              target: "Physical Therapy",
              value: 1
            },
            {
              source: "N",
              target: "Rehabilitation Therapy",
              value: 1
            },
            {
              source: "N",
              target: "Surgical Therapy",
              value: 3
            },
            {
              source: "N",
              target: "Procedure",
              value: 5
            }
          ]
        }
      };

        // 桑基图、树图等配置可以类似地简化和配置复用

        // 初始化图表
        initChart(document.getElementById("disease_pie"), option);
        initChart(document.getElementById("intervention_pie"), option2);
        initChart(document.getElementById("combined_pie"), option3);
        initChart(document.getElementById("sample_pie"), option4); // 这里需要根据实际调整
        initChart(document.getElementById("di_sankey"), option5);
        initChart(document.getElementById("dc_sankey"), option7);
        initChart(document.getElementById("ic_sankey"), option8);
        initChart(document.getElementById("t_tree"), option6);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    });

    return {};
  }
});
</script>


<template>

<n-space vertical size="large">
  <n-layout>
    <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative;width: 1800px;margin-left: auto; margin-right: auto;">
      <div style="width: 100%;">

        <div id="disease_pie" style="width: 1800px;height: 800px;margin-top: 50px;"></div>

        <div id="intervention_pie" style="width: 1800px;height: 800px;margin-top: 50px;"></div>
   
        <div id="combined_pie" style="width: 1800px;height: 800px;margin-top: 50px;"></div>

        <!-- <div id="sample_pie" style="width: 810px;height: 400px;margin-top: 50px;"></div> -->
      
        <div id="di_sankey" style="width: 1800px;height: 1000px;margin-top: 50px;"></div>

        <div id="dc_sankey" style="width: 1800px;height: 1000px;margin-top: 50px;"></div>

        <div id="ic_sankey" style="width: 1800px;height: 1000px;margin-top: 50px;"></div>
      
        <div id="t_tree" style="width: 1800PX;height: 1200px;margin-top: 50px;"></div>
      </div>
      
    </n-layout-content>  
  </n-layout>
</n-space>
</template>

<!-- scoped关键词是限定样式的作用范围 -->
<style scoped>

</style>
