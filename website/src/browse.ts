export interface BrowseField {
  key: string
  title: string
  width: number
  filterable?: boolean
}

export interface BrowseTable {
  tab: string
  file: string
  exportName: string
  fields: BrowseField[]
}

const pmid: BrowseField = { key: 'pmid', title: 'PMID', width: 105 }

export const tables: BrowseTable[] = [
  {
    tab: 'Disease',
    file: 'Display_disease_0108.json',
    exportName: 'Disease',
    fields: [
      pmid,
      { key: 'primarycategory', title: 'Disease Primary Category', width: 280, filterable: true },
      { key: 'disease', title: 'Disease Subcategory', width: 260, filterable: true },
      { key: 'stage', title: 'Stage / Grade of Diseases', width: 210 },
    ],
  },
  {
    tab: 'Study Population',
    file: 'Display_population.json',
    exportName: 'Study_population',
    fields: [
      pmid,
      { key: 'country', title: 'Country', width: 170, filterable: true },
      { key: 'age', title: 'Age', width: 240 },
      { key: 'gender', title: 'Gender', width: 180 },
    ],
  },
  {
    tab: 'MBIs',
    file: 'Display_MBI_0114_tag.json',
    exportName: 'MBI',
    fields: [
      pmid,
      { key: 'interventiontype', title: 'Intervention Type', width: 250, filterable: true },
      { key: 'interventionsetting', title: 'Intervention Setting', width: 200, filterable: true },
      { key: 'device', title: 'Intervention Device', width: 180 },
      { key: 'combinedwith', title: 'Is Combination Therapy', width: 155, filterable: true },
      { key: 'combinationtype', title: 'Combination Therapy Type', width: 225, filterable: true },
      { key: 'combinationdetail', title: 'Combination Therapy Detail', width: 280 },
      { key: 'theoreticalsupport', title: 'Theoretical Support', width: 230 },
    ],
  },
  {
    tab: 'Music Therapeutic Technique',
    file: 'Display_MTT_0113_tag.json',
    exportName: 'Music_technique',
    fields: [
      pmid,
      { key: 'techniquename', title: 'Technique Name', width: 220 },
      { key: 'type', title: 'Technique Type', width: 210, filterable: true },
      { key: 'description', title: 'Technique Description', width: 350 },
    ],
  },
  {
    tab: 'Session Content',
    file: 'Display_SC_0113_tag.json',
    exportName: 'Session',
    fields: [
      pmid,
      { key: 'duration', title: 'Duration', width: 150 },
      { key: 'frequency', title: 'Frequency', width: 170 },
      { key: 'totalinterventiontime', title: 'Study Period', width: 160 },
      { key: 'timingofintervention', title: 'Timing of Intervention', width: 230 },
      { key: 'theme', title: 'Intervention Theme', width: 220, filterable: true },
      { key: 'providerplatform', title: 'Provider/Platform', width: 190 },
      { key: 'intensity', title: 'Intensity', width: 150 },
    ],
  },
  {
    tab: 'Study',
    file: 'Display_Study_0111.json',
    exportName: 'Study',
    fields: [
      pmid,
      { key: 'studydesign', title: 'Study Design', width: 210, filterable: true },
      { key: 'samplesize', title: 'Sample Size', width: 135 },
      { key: 'experimentalsize', title: 'Experimental Group Size', width: 170 },
      { key: 'controlsize', title: 'Control Group Size', width: 150 },
      { key: 'goals', title: 'Goals / Effects', width: 200, filterable: true },
      { key: 'goaldetail', title: 'Goal / Effect Details', width: 320 },
      { key: 'effectivenessevidence', title: 'Effectiveness Evidence', width: 340 },
    ],
  },
]
