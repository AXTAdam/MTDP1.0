<script lang="ts">
import type { DataTableColumns } from 'naive-ui'
import { defineComponent, ref, h, onMounted } from 'vue'
import { NTag } from 'naive-ui'

type SCType = {
  scid: number
  duration: string
  frequency: string
  totalinterventiontime: string
  timingofintervention: string
  theme: string[]
  providerplatform: string
  musicdelivery: string
  theoreticalsupport: string
  intensity: string
};

const create_SCColumns = (): DataTableColumns<SCType> => {
  return [
    {
      title: 'SC ID',
      key: 'scid',
    },
    {
      title: 'Duration',
      key: 'duration',
    },
    {
      title: 'Frequency',
      key: 'frequency',
    },
    {
      title: 'Total Intervention Time',
      key: 'totalinterventiontime',
    },
    {
      title: 'Timing of Intervention',
      key: 'timingofintervention',
    },
    {
      title: 'Theme',
      key: 'theme',
      defaultFilterOptionValues: [],
      filterOptions: [
      {
        label: "ACT",
        value: "ACT"
      },
      {
        label: 'Recep',
        value: 'Recep'
      },
      {
        label: 'MM',
        value: 'MM'
      }
      ],
      filter(value, row: SCType) {
        if (!row.theme) return false; // 如果 disease 为 null 或 undefined，返回 false
        return row.theme.indexOf(value as string) !== -1;
      },
      render (row) {
        const tags = row.theme.map((tagKey) => {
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
                  size: 'small',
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
      title: 'Provider/Platform',
      key: 'providerplatform',
    },
    {
      title: 'Music Delivery',
      key: 'musicdelivery',
    },
    {
      title: 'Theoretical Support',
      key: 'theoreticalsupport',
    },
    {
      title: 'Intensity',
      key: 'intensity',
    }
  ]
};

export default defineComponent({
  setup() {
    const sc_data = ref<SCType[]>([]);
    
    // 获取数据
    onMounted(async () => {
      console.log("开始读取SC");
      const SC_response = await fetch(`${import.meta.env.BASE_URL}data/Display_SC_0113_tag.json`);
      sc_data.value = await SC_response.json();
      console.log("结束读取SC");
    });

    // CSV 导出功能
    const downloadCsv = () => {
      const csvContent = convertToCsv(sc_data.value);
      triggerDownload(csvContent, 'raw_data.csv');
    };

    const exportSorterAndFilterCsv = () => {
      // 暂时不做筛选，直接使用原始数据
      const filteredData = sc_data.value;
      const csvContent = convertToCsv(filteredData);
      triggerDownload(csvContent, 'filtered_data.csv');
    };

    // 将数据转换为 CSV 格式
    const convertToCsv = (data: SCType[]): string => {
      const headers = ['SC ID', 'Duration', 'Frequency', 'Total Intervention Time', 'Timing of Intervention', 'Theme', 'Provider/Platform', 'Music Delivery', 'Theoretical Support', 'Intensity'];
      const rows = data.map(item => [
        item.scid,
        item.duration,
        item.frequency,
        item.totalinterventiontime,
        item.timingofintervention,
        item.theme.join('; '),  // 将主题数组转为字符串
        item.providerplatform,
        item.musicdelivery,
        item.theoreticalsupport,
        item.intensity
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
      sc_data,
      sc_columns: create_SCColumns(),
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
    :columns="sc_columns"
    :data="sc_data"
    max-height="1000px"
    :pagination="pagination"
  />
</template>
