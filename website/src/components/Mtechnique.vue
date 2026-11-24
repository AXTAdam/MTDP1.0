<script lang="ts">
import type { DataTableColumns } from 'naive-ui'
import { defineComponent, ref, h, onMounted } from 'vue'
import { NTag } from 'naive-ui'

type MtechType = {
  pmid: number
  techniquename: string
  type: string[]
  description: string
};

const create_MtechColumns = (): DataTableColumns<MtechType> => {
  return [
    {
      title: 'PMID',
      key: 'pmid'
    },
    {
      title: 'Technique Name',
      key: 'techniquename'
    },
    {
      title: 'Type',
      key: 'type',
      render (row) {
        const tags = row.type.map((tagKey) => {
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
      title: 'Description',
      key: 'description',
      ellipsis: {
        tooltip: true,
        lineClamp: 2
      }
    }
  ]
};

export default defineComponent({
  setup() {
    const mtech_data = ref<MtechType[]>([]);
    
    // 获取数据
    onMounted(async () => {
      console.log("开始读取Mtech");
      const M_tech = await fetch(`${import.meta.env.BASE_URL}data/Display_MTT_0113_tag.json`);
      mtech_data.value = await M_tech.json();
      console.log("结束读取Mtech");
    });

    // CSV 导出功能
    const downloadCsv = () => {
      const csvContent = convertToCsv(mtech_data.value);
      triggerDownload(csvContent, 'raw_data.csv');
    };

    const exportSorterAndFilterCsv = () => {
      // 假设此功能会筛选过滤后的数据
      // const filteredData = mtech_data.value.filter(/* 在这里实现筛选逻辑 */);
      const filteredData = mtech_data.value;  // 与原始数据相同
      const csvContent = convertToCsv(filteredData);
      triggerDownload(csvContent, 'filtered_data.csv');
    };

    // 将数据转换为 CSV 格式
    const convertToCsv = (data: MtechType[]): string => {
      const headers = ['PMID', 'Technique Name', 'Type', 'Description'];
      const rows = data.map(item => [
        item.pmid,
        item.techniquename,
        item.type.join('; '),  // 类型数组转为字符串
        item.description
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
      mtech_data,
      mtech_columns: create_MtechColumns(),
      pagination1: { pageSize: 15, pageSlot: 9 },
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
    :columns="mtech_columns"
    :data="mtech_data"
    max-height="1000px"
    :pagination="pagination1"
  />
</template>
