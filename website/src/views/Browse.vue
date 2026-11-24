<script lang="ts">
import { defineComponent, onMounted} from 'vue'
// import { NTag } from 'naive-ui'
import Data_Disease from '../components/Data_Disease.vue'
import Data_Reference from '../components/Data_Reference.vue'
import Data_MBI from '../components/Data_MBI.vue'
import Mtechnique from '../components/Mtechnique.vue'
// import MBI from '../components/MBI.vue'
import Mselection from '../components/Mselection.vue'
import Msession from '../components/Msession.vue'
import Study from '../components/Study.vue'


export default defineComponent({
    setup() {
        // const disease_data = ref([]);
        // const reference_data = ref([]);
        // const mbi_data = ref([]);
        onMounted(async () => {
            // console.log("开始读取");
            // const M_response = await fetch('/data/Display_MBI_0114_tag.json');
            // mbi_data.value = await M_response.json();

            // console.log("结束读取");
        });
        return {
            // disease_data,
            // reference_data,
            // mbi_data,
            // disease_columns: create_DiseaseColumns(),
            // reference_columns: create_ReferenceColumns({
            //     ToPubmed(row: ReferenceType) {
            //         window.open(row.pubmed, '_blank');
            //     }
            // }),
            // mbi_columns: create_MBIColumns(),
            // pagesice 受控模式下的分页大小
            // pageslot 页码显示的个数
            // pagination_dis: { pageSize: 8, pageSlot: 9 },
            // pagination_mbi: { pageSize: 8, pageSlot: 9 },
            // pagination_ref: { pageSize: 4, pageSlot: 9 },
        };
    },
    components: { Msession }
})

</script>

<template>
  <n-space vertical size="large">
  <n-layout>
    <n-layout-content style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative;width: 72%;margin-left: auto; margin-right: auto;">
      
      <div style="padding-top: 100px;">
        <h1 style="font-size: 3.4em; color:#171C24; line-height: 1.1;">
          Browse
          <br>
        </h1>
      </div>


      <!-- <div style="display: flex; justify-content: center; align-items: center; padding: 24px; position: relative;">
            <n-input
            v-model=""
            @input=""
            type="text" 
            size="large" 
            placeholder="Search MTKB"
            color="#929EB7"
            clearable
            style="width: 100%; height: 60px; justify-content: center; align-items: center; box-shadow: 0px 6px 12px 0px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.08);"
            >
              <template #prefix>
                <n-icon size="25">
                  <SearchOutline color="#929EB7"/>
                </n-icon>
              </template>
            </n-input>
      </div> -->


      <n-tabs 
        type="bar" 
        animated 
        style="text-align: left"
        justify-content="end"
        tab-style="color: #92BAFF;font-weight: bold;text-align: center;"
        >
        <template #prefix>
          <H4 style="color: #929EB7;">Data Platform</H4>
        </template>

        <n-tab-pane name="Disease" tab="Disease" >
          <n-card>
            <!-- <n-data-table
            :columns="disease_columns"
            :data="disease_data"
            max-height="360px"
            :pagination="pagination_dis"
            /> -->
            <Data_Disease></Data_Disease>
          </n-card>
        </n-tab-pane>

        <!-- <n-tab-pane name="Target Group" tab="TargetGroup">
          <n-card> -->
            <!-- <n-data-table
            :columns="disease_columns"
            :data="disease_data"
            max-height="360px"
            :pagination="pagination_ref"
            /> -->
          <!-- </n-card>
        </n-tab-pane> -->

        <n-tab-pane name="MBIs" tab="MBIs">
          <n-card>
            <!-- <n-data-table 
            :columns="mbi_columns"
            :data="mbi_data"
            max-height="360px"
            :pagination="pagination_mbi"
            /> -->
            <!-- <MBI></MBI> -->
            <Data_MBI></Data_MBI>
          </n-card>
        </n-tab-pane>

        <n-tab-pane name="Music Therapeutic Technique" tab="MusicTherapeuticTechnique">
          <n-card>
            <Mtechnique></Mtechnique>
          </n-card>
        </n-tab-pane>

        <n-tab-pane name="Session Content" tab="SessionContent">
          <n-card>
            <Msession></Msession>
          </n-card>
        </n-tab-pane>

        <n-tab-pane name="Music Selection" tab="MusicSelection">
          <n-card>
            <Mselection></Mselection>
          </n-card>
        </n-tab-pane>

        <n-tab-pane name="Study" tab="Study">
          <n-card>
            <Study></Study>
          </n-card>
        </n-tab-pane>

        <n-tab-pane name="Reference" tab="Reference">
          <n-card>
            <!-- <n-data-table
            :columns="reference_columns"
            :data="reference_data"
            max-height="360px"
            :pagination="pagination_ref"
            /> -->
            <Data_Reference></Data_Reference>
          </n-card>
        </n-tab-pane>


              
      </n-tabs>






    </n-layout-content>
  </n-layout>
  </n-space>
</template>

<!-- scoped关键词是限定样式的作用范围 -->
<style scoped>
h2{
  font-size: 24px;
  margin-bottom: 0px;
  margin-top: 60px;
  letter-spacing: -0.03em;
}

p{
  color: #3c4b62;
  font-size: 14px;
  line-height: 28px;
  margin-top: 10px;
  letter-spacing: 0px;
}

.lead{
  font-size: 18px;
  line-height: 32px;
  font-weight: 500;
  margin-bottom: 0px;
  margin-top: 40px;
  line-height: 2;
  color: #647080;
}

a {
  color: #3880FF;
  text-decoration: none;
  transition:border-color 0.3s;
  border-bottom:1px solid transparent;
}

</style>
