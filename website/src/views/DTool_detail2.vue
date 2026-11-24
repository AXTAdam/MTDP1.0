<script setup lang="ts">
import type { DataTableColumns } from 'naive-ui'
import { ref, onMounted } from 'vue'
import { NTag } from 'naive-ui'
import { computed } from 'vue'

type MergeType = {
  PMID: string;
  Country: string;
  Age: string;
  Gender: string;
  Disease_primary_category: string;
  Disease_subcategory: string;
  Stage_Grade_of_Diseases: string;
  InterventionType: string;
  Combined_With_Usual_Therapy: string;
  The_treatment_method_adopted: string;
  Setting: string;
  Duration: string;
  Duration_Standardized: string;
  Frequency: string;
  Total_Intervention_Time: string;
  Total_Intervention_Time_Standardized: string;
  Timing_of_intervention: string;
  Theme: string;
  Provider_Platform: string;
  Music_Delivery: string;
  Theoretical_Support: string;
  Intensity: string;
  Musical_instruments: string;
  Therapeutic_Rhythm: string;
  Tempo: string;
  Genre: string;
  Sound_Level: string;
  Music_Selection_Criteria: string;
  Therapeutic_Melody: string;
  SongList_Song_Artist: string;
  MSID: string;
  Music_selection_strategy: string;
  TechniqueName: string;
  Type: string;
  Content_Description: string;
  StudyDesign: string;
  SampleSize: string;
  ControlGroup: string;
  EvidenceLevel: string;
  Title: string;
  Authors: string;
  Journal_Book: string;
  Publication_Year: string;
  Abstract: string;
};


// 定义 props1
const props = defineProps<{
  pmids: string[]
}>();

console.log('Received PMIDs:', props.pmids);

const pmids1 = props.pmids;

// 创建列配置
// const create_MergeColumns = (): DataTableColumns<MergeType> => {
//   return [
//     {
//       title: 'PMID',
//       key: 'PMID',
//     },
//     {
//       title: 'Country',
//       key: 'Country',
//     },
//     {
//       title: 'Age',
//       key: 'Age',
//     },
//     {
//       title: 'Gender',
//       key: 'Gender',
//     },
//     {
//       title: 'Disease Primary Category',
//       key: 'Disease_primary_category',
//     },
//     {
//       title: 'Disease Subcategory',
//       key: 'Disease_subcategory',
//     },
//     // {
//     //   title: 'Stage / Grade of Diseases',
//     //   key: 'Stage_Grade_of_Diseases',
//     // },
//     // {
//     //   title: 'Intervention Type',
//     //   key: 'InterventionType',
//     // },
//     // {
//     //   title: 'Combined With Usual Therapy',
//     //   key: 'Combined_With_Usual_Therapy',
//     // },
//     // {
//     //   title: 'Treatment Method Adopted',
//     //   key: 'The_treatment_method_adopted',
//     // },
//     {
//       title: 'Setting',
//       key: 'Setting',
//     },
//     {
//       title: 'Duration',
//       key: 'Duration',
//     },
//     {
//       title: 'Duration Standardized',
//       key: 'Duration_Standardized',
//     },
//     {
//       title: 'Frequency',
//       key: 'Frequency',
//     },
//     {
//       title: 'Total Intervention Time',
//       key: 'Total_Intervention_Time',
//     },
//     {
//       title: 'Total Intervention Time Standardized',
//       key: 'Total_Intervention_Time_Standardized',
//     },
//     {
//       title: 'Timing of Intervention',
//       key: 'Timing_of_intervention',
//     },
//     {
//       title: 'Theme',
//       key: 'Theme',
//     },
//     {
//       title: 'Provider/Platform',
//       key: 'Provider_Platform',
//     },
//     {
//       title: 'Music Delivery',
//       key: 'Music_Delivery',
//     },
//     {
//       title: 'Theoretical Support',
//       key: 'Theoretical_Support',
//     },
//     {
//       title: 'Intensity',
//       key: 'Intensity',
//     },
//     {
//       title: 'Musical Instruments',
//       key: 'Musical_instruments',
//     },
//     {
//       title: 'Therapeutic Rhythm',
//       key: 'Therapeutic_Rhythm',
//     },
//     {
//       title: 'Tempo',
//       key: 'Tempo',
//     },
//     {
//       title: 'Genre',
//       key: 'Genre',
//     },
//     {
//       title: 'Sound Level',
//       key: 'Sound_Level',
//     },
//     {
//       title: 'Music Selection Criteria',
//       key: 'Music_Selection_Criteria',
//     },
//     {
//       title: 'Therapeutic Melody',
//       key: 'Therapeutic_Melody',
//     },
//     {
//       title: 'Song List / Song Artist',
//       key: 'SongList_Song_Artist',
//     },
//     // {
//     //   title: 'MSID',
//     //   key: 'MSID',
//     // },
//     {
//       title: 'Music Selection Strategy',
//       key: 'Music_selection_strategy',
//     },
//     {
//       title: 'Technique Name',
//       key: 'TechniqueName',
//     },
//     {
//       title: 'Type',
//       key: 'Type',
//     },
//     {
//       title: 'Content Description',
//       key: 'Content_Description',
//     },
//     {
//       title: 'Study Design',
//       key: 'StudyDesign',
//     },
//     {
//       title: 'Sample Size',
//       key: 'SampleSize',
//     },
//     {
//       title: 'Control Group',
//       key: 'ControlGroup',
//     },
//     // {
//     //   title: 'Evidence Level',
//     //   key: 'EvidenceLevel',
//     // },
//     {
//       title: 'Title',
//       key: 'Title',
//     },
//     {
//       title: 'Authors',
//       key: 'Authors',
//     },
//     {
//       title: 'Journal / Book',
//       key: 'Journal_Book',
//     },
//     {
//       title: 'Publication Year',
//       key: 'Publication_Year',
//     },
//     {
//       title: 'Abstract',
//       key: 'Abstract',
//     }
//   ];
// };


// 定义数据和方法
const merge_data = ref<MergeType[]>([]);

// 获取数据
onMounted(async () => {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}data/dt/merged_data.json`)
    if (!response.ok) throw new Error("Could not load study details")
    merge_data.value = await response.json()
    console.log("结束读取merge");
  } catch (error) {
    // console.error("Error fetching JSON:", error);
  }
});

const filteredData = computed(() => {
  // 筛选 merge_data 中的行，只保留与 props.pmids 匹配的行
  const pmidsSet = new Set(props.pmids.map(pmid => pmid.toString())); // 将 pmids 转为字符串 Set
  const filtered = merge_data.value.filter(row => {
    const rowPmid = row.PMID.toString(); // 确保 row 的 PMID 也转换为字符串
    const isMatched = pmidsSet.has(rowPmid); // 检查是否匹配
    // console.log(`Checking PMID: ${rowPmid} - Matched: ${isMatched}`); // 输出调试信息
    return isMatched;
  });
  return filtered;
});


// 转置数据，每行数据转换为“字段名”和“值”两列格式
const transformedData = computed(() => {
  return filteredData.value
    .map(row => {
      return Object.keys(row).map(key => ({
        field: key,
        value: row[key as keyof typeof row] // 类型断言以避免类型错误
      }));
    })
    .flat(); // 扁平化数组
});



// 定义表格列
const transformedColumns: DataTableColumns<{ field: string; value: string | number }> = [
  { title: 'Field', key: 'field' },
  { title: 'Value', key: 'value' }
]

// 分页配置
const pagination = { pageSize: 44 }



// CSV 导出功能
const downloadCsv = () => {
  const csvContent = convertToCsv(merge_data.value);
  triggerDownload(csvContent, 'raw_data.csv');
};

const exportSorterAndFilterCsv = () => {
  const csvContent = convertToCsv(filteredData.value);
  triggerDownload(csvContent, 'filtered_data.csv');
};

const convertToCsv = (data: MergeType[]): string => {
  const headers = [
    'PMID', 'Country', 'Age', 'Gender', 'Disease Primary Category', 'Disease Subcategory', 
    'Stage / Grade of Diseases', 'Intervention Type', 'Combined With Usual Therapy', 
    'Treatment Method Adopted', 'Setting', 'Duration', 'Duration Standardized', 'Frequency', 
    'Total Intervention Time', 'Total Intervention Time Standardized', 'Timing of Intervention', 
    'Theme', 'Provider/Platform', 'Music Delivery', 'Theoretical Support', 'Intensity', 
    'Musical Instruments', 'Therapeutic Rhythm', 'Tempo', 'Genre', 'Sound Level', 
    'Music Selection Criteria', 'Therapeutic Melody', 'Song List / Song Artist', 'MSID', 
    'Music Selection Strategy', 'Technique Name', 'Type', 'Content Description', 'Study Design', 
    'Sample Size', 'Control Group', 'Evidence Level', 'Title', 'Authors', 'Journal / Book', 
    'Publication Year', 'Abstract'
  ];
  
  const rows = data.map(item => [
    item.PMID,
    item.Country,
    item.Age,
    item.Gender,
    item.Disease_primary_category,
    item.Disease_subcategory,
    item.Stage_Grade_of_Diseases,
    item.InterventionType,
    item.Combined_With_Usual_Therapy,
    item.The_treatment_method_adopted,
    item.Setting,
    item.Duration,
    item.Duration_Standardized,
    item.Frequency,
    item.Total_Intervention_Time,
    item.Total_Intervention_Time_Standardized,
    item.Timing_of_intervention,
    item.Theme,
    item.Provider_Platform,
    item.Music_Delivery,
    item.Theoretical_Support,
    item.Intensity,
    item.Musical_instruments,
    item.Therapeutic_Rhythm,
    item.Tempo,
    item.Genre,
    item.Sound_Level,
    item.Music_Selection_Criteria,
    item.Therapeutic_Melody,
    item.SongList_Song_Artist,
    item.MSID,
    item.Music_selection_strategy,
    item.TechniqueName,
    item.Type,
    item.Content_Description,
    item.StudyDesign,
    item.SampleSize,
    item.ControlGroup,
    item.EvidenceLevel,
    item.Title,
    item.Authors,
    item.Journal_Book,
    item.Publication_Year,
    item.Abstract
  ]);

  // 拼接 CSV 字符串
  const csvRows = [headers.join(','), ...rows.map(row => row.join(','))];
  return csvRows.join('\n');
};


// 触发 CSV 下载
const triggerDownload = (csvContent: string, filename: string) => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// 导出给模板使用的变量
// const merge_columns = create_MergeColumns();
// const pagination = { pageSize: 15, pageSlot: 9 };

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

      
      <div>
        <h1>Matched PMIDs</h1>
        <!-- 判断 pmids 是否为空或者是否为 null -->
        <ul v-if="pmids1 && pmids1.length > 0" style="display: flex; flex-wrap: wrap; gap: 10px; list-style-type: none; padding: 0;">
          <li v-for="pmid in pmids1" :key="pmid" style="flex: 1 1 auto; min-width: 100px;">{{ pmid }}</li>
        </ul>

        <!-- 如果 pmids 为空或为 null，显示提示信息 -->
        <p v-else>No matched PMIDs found.</p>
      </div>

      <n-button style="margin-bottom: 20px; margin-right: 10px;" 
        @click="downloadCsv">
        Export CSV (raw data)
      </n-button>
      <n-button @click="exportSorterAndFilterCsv">
        Export CSV (filtered data)
      </n-button>

      <n-data-table
        :columns="transformedColumns"
        :data="transformedData"
        max-height="1000px"
        :pagination="pagination"
      />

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
