<script lang="ts">
import type { DataTableColumns } from 'naive-ui'
import { defineComponent, ref, onMounted } from 'vue'

type MSType = {
  msid: number
  musicalinstruments: string
  rhythm: string
  tempo: string
  soundlevel: string
  musicselectioncriteria: string
  melody: string
  songlist: string
  musicselection: string
};

const create_MSColumns = (): DataTableColumns<MSType> => {
  return [
    {
      title: 'MS ID',
      key: 'msid',
    },
    {
      title: 'Musical Instruments',
      key: 'musicalinstruments',
    },
    {
      title: 'Rhythm',
      key: 'rhythm',
    },
    {
      title: 'Tempo',
      key: 'tempo',
    },
    {
      title: 'Sound Level',
      key: 'soundlevel',
    },
    {
      title: 'Music Selection Criteria',
      key: 'musicselectioncriteria',
      ellipsis: {
        tooltip: true
      }
    },
    {
      title: 'Melody',
      key: 'melody',
    },
    {
      title: 'Song List',
      key: 'songlist',
      ellipsis: {
        tooltip: true
      }
    },
    {
      title: 'Music Selection',
      key: 'musicselection',
    }
  ]
};

export default defineComponent({
  setup() {
    const ms_data = ref<MSType[]>([]);

    // 获取数据
    onMounted(async () => {
      console.log("开始读取MS");
      const MS_response = await fetch(`${import.meta.env.BASE_URL}data/Display_MS_0113.json`);
      ms_data.value = await MS_response.json();
      console.log("结束读取MS");
    });

    // CSV 导出功能
    const downloadCsv = () => {
      const csvContent = convertToCsv(ms_data.value);
      triggerDownload(csvContent, 'raw_data.csv');
    };

    const exportSorterAndFilterCsv = () => {
      // 暂时不做筛选，直接使用原始数据
      const filteredData = ms_data.value;
      const csvContent = convertToCsv(filteredData);
      triggerDownload(csvContent, 'filtered_data.csv');
    };

    // 将数据转换为 CSV 格式
    const convertToCsv = (data: MSType[]): string => {
      const headers = ['MS ID', 'Musical Instruments', 'Rhythm', 'Tempo', 'Sound Level', 'Music Selection Criteria', 'Melody', 'Song List', 'Music Selection'];
      const rows = data.map(item => [
        item.msid,
        item.musicalinstruments,
        item.rhythm,
        item.tempo,
        item.soundlevel,
        item.musicselectioncriteria,
        item.melody,
        item.songlist,
        item.musicselection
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
      ms_data,
      ms_columns: create_MSColumns(),
      pagination: { pageSize: 15, pageSlot: 9 },
      downloadCsv,
      exportSorterAndFilterCsv
    };
  },
});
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
    :columns="ms_columns"
    :data="ms_data"
    max-height="1000px"
    :pagination="pagination"
  />
</template>
