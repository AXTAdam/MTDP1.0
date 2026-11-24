<script lang="ts">
import type { DataTableColumns } from 'naive-ui';
import { defineComponent, ref, onMounted } from 'vue';

type SDType = {
  pmid: number;
  studydesign: string;
  samplesize: string;
  controlgroup: string;
  evidencelevel: string;
};

const create_SDColumns = (): DataTableColumns<SDType> => {
  return [
    {
      title: 'PMID',
      key: 'pmid',
    },
    {
      title: 'Study Design',
      key: 'studydesign',
    },
    {
      title: 'Sample Size',
      key: 'samplesize',
    },
    {
      title: 'Control Group',
      key: 'controlgroup',
    },
    {
      title: 'Evidence Level',
      key: 'evidencelevel',
    }
  ];
};

export default defineComponent({
  setup() {
    const sd_data = ref<SDType[]>([]);
    const originalData = ref<SDType[]>([]);

    onMounted(async () => {
      console.log("开始读取SD");
      const SD_response = await fetch(`${import.meta.env.BASE_URL}data/Display_Study_0111.json`);
      const data = await SD_response.json();
      sd_data.value = data;
      originalData.value = data;
      console.log("结束读取SD");
    });

    // CSV 导出功能
    const downloadCsv = () => {
      const csvContent = convertToCsv(sd_data.value);
      triggerDownload(csvContent, 'raw_data.csv');
    };

    const exportSorterAndFilterCsv = () => {
      // 此处可以加入筛选逻辑，目前使用全部数据
      const filteredData = sd_data.value;
      const csvContent = convertToCsv(filteredData);
      triggerDownload(csvContent, 'filtered_data.csv');
    };

    // 将数据转换为 CSV 格式
    const convertToCsv = (data: SDType[]): string => {
      const headers = ['PMID', 'Study Design', 'Sample Size', 'Control Group', 'Evidence Level'];
      const rows = data.map(item => [
        item.pmid,
        item.studydesign,
        item.samplesize,
        item.controlgroup,
        item.evidencelevel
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

    return {
      sd_data,
      sd_columns: create_SDColumns(),
      pagination: { pageSize: 15, pageSlot: 9 },
      downloadCsv,
      exportSorterAndFilterCsv,
    };
  },
})
</script>

<template>
  <n-button style="margin-bottom: 20px; margin-right: 10px;" 
      @click="downloadCsv">
        Export CSV (raw data)
  </n-button>
  <n-button @click="exportSorterAndFilterCsv">
        Export CSV (filtered data)
  </n-button>
  <n-data-table
    :columns="sd_columns"
    :data="sd_data"
    max-height="1000px"
    :pagination="pagination"
  />
</template>
