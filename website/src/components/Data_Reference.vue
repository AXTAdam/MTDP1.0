<script lang="ts">
import type { DataTableColumns } from 'naive-ui'
import { defineComponent, ref, h, onMounted } from 'vue'
import { NButton } from 'naive-ui'

type ReferenceType = {
  title: string
  auther: string
  journal: string
  year: number
  pubmed: string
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
            round: true,
            color: '#1890ff',
            onClick: () => ToPubmed(row)
          },
          { default: () => 'Pubmed link' }
        )
      }
    }
  ]
};

export default defineComponent({
  setup() {
    const reference_data = ref<ReferenceType[]>([]);
    
    // 读取 JSON 数据
    onMounted(async () => {
      console.log("开始读取Data_Reference");
      const R_response = await fetch(`${import.meta.env.BASE_URL}data/Display_reference.json`);
      reference_data.value = await R_response.json();
      console.log("结束读取Data_Reference");
    });

    // 导出 CSV
    const downloadCsv = () => {
      const csvContent = convertToCsv(reference_data.value);
      triggerDownload(csvContent, 'raw_reference_data.csv');
    };

    const exportSorterAndFilterCsv = () => {
      const filteredData = reference_data.value; // 根据需要获取过滤后的数据
      const csvContent = convertToCsv(filteredData);
      triggerDownload(csvContent, 'filtered_reference_data.csv');
    };

    // 将数据转换为 CSV 格式
    const convertToCsv = (data: ReferenceType[]): string => {
      const headers = ['Title', 'Auther', 'Journal', 'Year', 'Pubmed'];
      const rows = data.map(item => [
        item.title,
        item.auther,
        item.journal,
        item.year.toString(),
        item.pubmed
      ]);

      // 拼接 CSV 字符串
      const csvRows = [headers.join(','), ...rows.map(row => row.join(','))];
      return csvRows.join('\n');
    };

    // 触发 CSV 文件下载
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
      reference_data,
      reference_columns: create_ReferenceColumns({
        ToPubmed(row: ReferenceType) {
          window.open(row.pubmed, '_blank');
        }
      }),
      downloadCsv,
      exportSorterAndFilterCsv,
      pagination: { pageSize: 15, pageSlot: 9 },
    }
  }
})
</script>

<template>
  <n-button style="margin-bottom: 20px; margin-right: 10px;" @click="downloadCsv">
    Export CSV (raw data)
  </n-button>
  <n-button @click="exportSorterAndFilterCsv">
    Export CSV (filtered data)
  </n-button>
  <n-data-table
    :columns="reference_columns"
    :data="reference_data"
    max-height="1000px"
    :pagination="pagination"
  />
</template>
