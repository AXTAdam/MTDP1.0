


export interface DiseaseType {
  pmid: number
  disease: string
  stage: string[]
  icdcode: string
  target_group?: string
  intervention?: string
  technique?: string
}


export interface ReferenceType {
  title: string
  auther: string
  author?: string
  journal: string
  year: number
  pubmed: string
  pmid?: number
}


export interface MBIType {
  pmid: number
  'Music-based intervention': string
  'Target group': string
  'Music therapeutic technique': string
  'Session content': string
  'Music selection': string
  tags?: string[]
}


export interface MTTType {
  pmid: number
  technique: string
  description: string
  category?: string
}


export interface StudyType {
  pmid: number
  title: string
  authors: string
  journal: string
  year: number
  doi?: string
  abstract?: string
}


export interface SessionContentType {
  pmid: number
  content: string
  duration?: string
  frequency?: string
}


export interface MusicSelectionType {
  pmid: number
  music_type: string
  genre?: string
  artist?: string
  title?: string
}


export interface SystemCollectionType {
  pmid: number
  system: string
  description?: string
}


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


export interface RouteMeta {
  preload?: boolean
  chunkName?: string
  title?: string
  description?: string
}


export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}


export interface DownloadableFile {
  filename: string
  url: string
  size?: number
  mimetype?: string
}


export interface ComponentProps {
  pmids?: string[]
  data?: any[]
  loading?: boolean
}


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


export type DataTableColumns<T = any> = DataTableColumn<T>[]
