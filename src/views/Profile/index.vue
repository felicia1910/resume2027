<template>
  <div>
    <SelectPlugin
      :items="filterItems"
      :value="filterValue"
      :css="'pro-select'"
      @change="changeOption"
    />

    <!-- 被顯示 -->
    <div class="allItemBox" v-if="profilesData.length > 0">
      <div
        class="ItemBox"
        v-for="v in profilesData"
        :key="v.id"
      >
        <div class="itemPic" @click="seeDetail(v)">
          <img :src="store.imgUrl + v.detail.titlePic" :alt="$t('PicAlt')" />
        </div>
        <div class="itemTitle">{{ v.name }}</div>
        <div class="itemText">{{ v.summary }}</div>
      </div>
    </div>
    <!-- 頁數 -->
    <el-pagination
      layout="prev, pager, next"
      :total="filteredProfiles.length"
      :page-size="perPage"
      :current-page="nowPage"
      @current-change="changePage"
    />
  </div>
</template>

<script setup lang="ts">
import SelectPlugin from "@/components/SelectPlugin/index.vue";
import { useRouter } from "vue-router";
import { Profiless } from "@/composition-api";
import { useStore } from "@/store/index";
import type { Profile } from "@/common/typeInterface";

const router = useRouter();
const store = useStore();
const {
  filterItems,
  filteredProfiles,
  profilesData,
  filterValue,
  nowPage,
  perPage,
  changeOption,
  changePage,
} = Profiless();

const seeDetail = (val: Profile) => {
  router.push({ name: "ProfileDetail", params: { id: val.id } });
};
</script>
