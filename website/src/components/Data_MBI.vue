<script lang="ts">
import type { DataTableColumns } from 'naive-ui';
import { defineComponent, ref, h, onMounted } from 'vue';
import { NTag } from 'naive-ui';

type MBIType = {
  mbiid: number;
  interventiontype: string[];
  combinedwith: string[];
  fundamentaltherapy: string[];
  interventionsetting: string[];
};

const create_MBIColumns = (): DataTableColumns<MBIType> => {
  return [
    {
      title: 'MBI ID',
      key: 'mbiid',
      width: 70
    },
    {
      title: 'Intervention Type',
      key: 'interventiontype',
      defaultFilterOptionValues: [],
      filterOptions: [
      {
        label: "Listening to Music",
        value: "Listening to Music"
      },
      {
        label: 'Singing',
        value: 'Singing'
      },
      // {
      //   label: 'Music Making',
      //   value: 'Music Making'
      // }
    ],
    filter(value, row: MBIType) {
      if (!row.interventiontype) return false; // 如果 disease 为 null 或 undefined，返回 false
      return row.interventiontype.indexOf(value as string) !== -1;
    },
      render(row) {
        const tags = row.interventiontype.map((tagKey) => {
          return h(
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
          )
        });
        return tags;
      }
    },
    {
      title: 'Combined With',
      key: 'combinedwith',
      render(row) {
        const tags = row.combinedwith.map((tagKey) => {
          return (tagKey === 'NA' || tagKey === 'Not Combined')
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
      title: 'Fundamental Therapy',
      key: 'fundamentaltherapy',
      width: 400,
      render(row) {
        const tags = row.fundamentaltherapy.map((tagKey) => {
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
      title: 'Intervention Setting',
      key: 'interventionsetting',
      render(row) {
        const tags = row.interventionsetting.map((tagKey) => {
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
    }
  ];
};

export default defineComponent({
  setup() {
    const mbi_data = ref<MBIType[]>([]);

    onMounted(async () => {
      console.log('开始读取Data_MBI');
      const M_response = await fetch(`${import.meta.env.BASE_URL}data/Display_MBI_0114_tag.json`);
      const data = await M_response.json();
      mbi_data.value = data;
      console.log('结束读取Data_MBI');
    });

    // CSV 导出功能
    const convertToCsv = (data: MBIType[]): string => {
      const headers = ['MBI ID', 'Intervention Type', 'Combined With', 'Fundamental Therapy', 'Intervention Setting'];
      const rows = data.map(item => [
        item.mbiid,
        item.interventiontype.join('; '),  // 将数组转为字符串
        item.combinedwith.join('; '),
        item.fundamentaltherapy.join('; '),
        item.interventionsetting.join('; ')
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

    const downloadCsv = () => {
      const csvContent = convertToCsv(mbi_data.value);
      triggerDownload(csvContent, 'MBI_raw_data.csv');
    };

    const exportSorterAndFilterCsv = () => {
      const filteredData = mbi_data.value;  // 可替换为实际筛选后的数据
      const csvContent = convertToCsv(filteredData);
      triggerDownload(csvContent, 'MBI_filtered_data.csv');
    };

    return {
      mbi_data,
      mbi_columns: create_MBIColumns(),
      pagination: { pageSize: 15, pageSlot: 8 },
      downloadCsv,
      exportSorterAndFilterCsv
    };
  }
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
    :columns="mbi_columns"
    :data="mbi_data"
    max-height="1000px"
    :pagination="pagination"
    striped
  />
</template>
