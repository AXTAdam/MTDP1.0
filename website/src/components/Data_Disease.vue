<script lang="ts">
import type { DataTableColumns } from 'naive-ui';
import { defineComponent, ref, h, onMounted } from 'vue';
import { NTag } from 'naive-ui';

type DiseaseType = {
  pmid: number;
  disease: string;
  stage: string[];
  icdcode: string;
};

const create_DiseaseColumns = (): DataTableColumns<DiseaseType> => {
  return [
    {
      title: 'PMID',
      key: 'pmid'
    },
    {
      title: 'Disease',
      key: 'disease',
      defaultFilterOptionValues: [],
      filterOptions: [
      {
        label: "Alzheimer's disease",
        value: "Alzheimer's disease"
      },
      {
        label: 'Stroke',
        value: 'Stroke'
      }
    ],
    filter(value, row: DiseaseType) {
      if (!row.disease) return false; // 如果 disease 为 null 或 undefined，返回 false
      return row.disease.indexOf(value as string) !== -1;
    }
    },
    {
      title: 'Stage / Grade of Diseases',
      key: 'stage',
      render(row) {
        const tags = row.stage.map((tagKey) => {
          return tagKey === 'NA' 
            ? h('span', {}, tagKey)  
            : h(
                NTag,
                {
                  style: {
                    marginRight: '6px'
                  },
                  type: 'info',
                  bordered: false,
                  size: 'small'
                },
                {
                  default: () => tagKey
                }
              );
        });
        return tags;
      }
    },
    {
      title: 'ICD & ICHI',
      key: 'icdcode'
    }
  ];
};

// CSV 导出功能
const convertToCsv = (data: DiseaseType[]): string => {
  const headers = ['PMID', 'Disease', 'Stage', 'ICD & ICHI'];
  const rows = data.map(item => [
    item.pmid,
    item.disease,
    item.stage.join('; '),  // 将数组转换为字符串
    item.icdcode
  ]);

  const csvRows = [headers.join(','), ...rows.map(row => row.join(','))];
  return csvRows.join('\n');
};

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

export default defineComponent({
  setup() {
    const disease_data = ref<DiseaseType[]>([]);

    onMounted(async () => {
      console.log("开始读取Data_Disease");
      const D_response = await fetch(`${import.meta.env.BASE_URL}data/Display_disease_0108.json`);
      disease_data.value = await D_response.json();
      console.log("结束读取Data_Disease");
    });

    const downloadCsv = () => {
      const csvContent = convertToCsv(disease_data.value);
      triggerDownload(csvContent, 'Disease_raw_data.csv');
    };

    const exportSorterAndFilterCsv = () => {
      const filteredData = disease_data.value;  // 若需筛选，可替换为筛选后的数据
      const csvContent = convertToCsv(filteredData);
      triggerDownload(csvContent, 'Disease_filtered_data.csv');
    };

    return {
      disease_data,
      disease_columns: create_DiseaseColumns(),
      pagination: { pageSize: 15, pageSlot: 9 },
      downloadCsv,
      exportSorterAndFilterCsv
    };
  },
});
</script>

<template>
  <n-button style="margin-bottom: 20px; margin-right: 10px;" @click="downloadCsv">
    Export CSV (raw data)
  </n-button>
  <n-button @click="exportSorterAndFilterCsv">
    Export CSV (filtered data)
  </n-button>
  <n-data-table
    :columns="disease_columns"
    :data="disease_data"
    max-height="1000px"
    :pagination="pagination"
  />
</template>
