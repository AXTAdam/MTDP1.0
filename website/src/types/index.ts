// Music Therapy Knowledge Base - 全局类型定义

// 疾病数据类型
export interface DiseaseType {
  pmid: number
  disease: string
  stage: string[]
  icdcode: string
  target_group?: string
  intervention?: string
  technique?: string
}

// 参考文献数据类型
export interface ReferenceType {
  title: string
  auther: string  // 注意：原始数据中拼写为auther，保持一致
  author?: string // 可选的正确拼写
  journal: string
  year: number
  pubmed: string
  pmid?: number
}

// 音乐基础干预（MBI）数据类型
export interface MBIType {
  pmid: number
  'Music-based intervention': string
  'Target group': string
  'Music therapeutic technique': string
  'Session content': string
  'Music selection': string
  tags?: string[]
}

// 音乐治疗技术（MTT）数据类型
export interface MTTType {
  pmid: number
  technique: string
  description: string
  category?: string
}

// 研究数据类型
export interface StudyType {
  pmid: number
  title: string
  authors: string
  journal: string
  year: number
  doi?: string
  abstract?: string
}

// 会话内容数据类型
export interface SessionContentType {
  pmid: number
  content: string
  duration?: string
  frequency?: string
}

// 音乐选择数据类型
export interface MusicSelectionType {
  pmid: number
  music_type: string
  genre?: string
  artist?: string
  title?: string
}

// 系统层级（System Collections）数据类型
export interface SystemCollectionType {
  pmid: number
  system: string
  description?: string
}

// ECharts 图表配置类型
export interface EChartOption {
  title: {
    text: string
    left?: string | number
    top?: string | number
    textStyle?: {
      fontSize?: number
      fontWeight?: string | number
    }
  }
  backgroundColor?: string
  tooltip?: {
    trigger?: 'item' | 'axis' | 'none'
    formatter?: string | Function
    backgroundColor?: string
  }
  legend?: {
    type?: 'plain' | 'scroll'
    orient?: 'horizontal' | 'vertical'
    left?: string | number
    right?: string | number
    top?: string | number
    bottom?: string | number
  }
  series: Array<{
    type: 'pie' | 'bar' | 'line' | 'scatter'
    name?: string
    radius?: string | [string, string]
    data?: Array<{ value: number; name: string }>
    itemStyle?: {
      borderRadius?: number | string
      borderColor?: string
      borderWidth?: number
    }
    label?: {
      show?: boolean
      formatter?: string | Function
    }
  }>
}

// Vue Router 元信息类型
export interface RouteMeta {
  preload?: boolean
  chunkName?: string
  title?: string
  description?: string
}

// API 响应类型
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 下载文件类型
export interface DownloadableFile {
  filename: string
  url: string
  size?: number
  mimetype?: string
}

// 组件 Props 类型
export interface ComponentProps {
  pmids?: string[]
  data?: any[]
  loading?: boolean
}

// Naive UI DataTable 列类型
export interface DataTableColumn<T = any> {
  title: string
  key: string
  width?: number
  render?: (row: T) => any
  sorter?: (row1: T, row2: T) => number
  filter?: (value: string, row: T) => boolean
  filterOptions?: Array<{
    label: string
    value: string
  }>
}

// Naive UI DataTable 列集合类型
export type DataTableColumns<T = any> = DataTableColumn<T>[]
