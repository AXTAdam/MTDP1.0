
import * as echarts from 'echarts/core';


import { BarChart, LineChart, PieChart, MapChart, SankeyChart, TreeChart} from 'echarts/charts';


import {
    TitleComponent,
    TooltipComponent,
    GridComponent,
    DatasetComponent,
    TransformComponent,
    LegendComponent,
    GeoComponent,
    VisualMapComponent,
} from 'echarts/components';


import { LabelLayout, UniversalTransition } from 'echarts/features';


import { CanvasRenderer } from 'echarts/renderers';

import type {
    BarSeriesOption,
    LineSeriesOption,
    MapSeriesOption,
    PieSeriesOption,
    SankeySeriesOption,
    TreeSeriesOption,
} from 'echarts/charts';

import type {
    TitleComponentOption,
    TooltipComponentOption,
    GridComponentOption,
    DatasetComponentOption,
} from 'echarts/components';

import type { ComposeOption } from 'echarts/core';


export type EChartsOption = ComposeOption<
    | BarSeriesOption
    | LineSeriesOption
    | MapSeriesOption
    | PieSeriesOption
    | SankeySeriesOption
    | TreeSeriesOption
    | TitleComponentOption
    | TooltipComponentOption
    | GridComponentOption
    | DatasetComponentOption
>;


echarts.use([
    TitleComponent,
    TooltipComponent,
    GridComponent,
    DatasetComponent,
    TransformComponent,
    BarChart,
    LineChart,
    MapChart,
    LabelLayout,
    UniversalTransition,
    CanvasRenderer,
    LegendComponent,
    PieChart,
    GeoComponent,
    VisualMapComponent,
    SankeyChart,
    TreeChart,
]);


export default echarts;
