<template>
  <div v-if="profile">
    <div class="upBox" @click="goBack">
      <i class="fas fa-chevron-left"></i>
      <p class="upText">{{ $t("Profile.Datail.Previous") }}</p>
    </div>

    <div class="pigPic">
      <img
        :src="store.imgUrl + profile.detail.titlePic"
        :alt="$t('PicAlt')"
      />
    </div>

    <div class="textBox">
      <div class="smallTextBox">
        <div class="titleText">{{ profile.name }}</div>
        <a
          :href="profile.detail.url"
          class="btn"
          target="_blank"
          v-if="profile.detail.url"
        >
          <div class="watchBtn">{{ $t("Profile.Datail.Click") }}</div>
        </a>
      </div>

      <div class="detailText">
        <div class="textIn">{{ profile.detail.introduce }}</div>

        <div v-if="profile.detail.color">
          <div class="useTitle">{{ $t("Profile.Datail.Color") }}</div>
          <div
            class="use useColor"
            v-if="profile.detail.color.pic.length > 0"
          >
            <div
              v-for="(v, k) in profile.detail.color.pic"
              :key="k"
              :style="v.style"
            ></div>
          </div>
          <div
            :class="[
              'use useText',
              profile.detail.color.pic.length == 0 && 'useText-no-color',
            ]"
          >
            {{ profile.detail.color.text }}
          </div>
        </div>

        <div class="useTitle">{{ $t("Profile.Datail.Technology") }}</div>
        <div class="use">
          <ul>
            <li v-for="(v, k) in profile.detail.used" :key="k">
              <a :href="v.a" target="_blank" v-if="v.a"
                >{{ v.name }} &nbsp;:&nbsp;<span> {{ v.work }}</span></a
              >
              <div v-else>{{ v.name }}&nbsp;:&nbsp;{{ v.work }}</div>
            </li>

            <li v-if="profile.detail.gitHub">
              <a :href="profile.detail.gitHub" target="_blank"
                >GitHub: <span>{{ $t("Profile.Datail.Click") }}</span></a
              >
            </li>
          </ul>
        </div>

        <div v-if="profile.detail.team">
          <div class="useTitle">{{ $t("Profile.Datail.Team") }}</div>
          <div class="use">
            <ul>
              <li v-for="(v, k) in profile.detail.team.li" :key="k">
                {{ v.name }}&nbsp;:&nbsp;{{ v.work }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="detailPicBox" v-if="profile.detail.pics">
        <div
          class="detailPicBox-box"
          v-for="(v, k) in profile.detail.pics"
          :key="k"
        >
          <img
            class="pic-small"
            :src="store.imgUrl + v.name"
            :alt="$t('PicAlt')"
            @click="openPic = k"
          />
          <div class="picBoxForDetail" v-show="openPic === k">
            <div class="del" @click="openPic = null">X</div>
            <img :src="store.imgUrl + v.big" :alt="$t('PicAlt')" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ProfileDetails } from "@/composition-api";
import { useStore } from "@/store/index";

const route = useRoute();
const router = useRouter();
const store = useStore();
const { profile, notFound } = ProfileDetails(() => String(route.params.id ?? ""));

//目前放大的圖片(index)
const openPic = ref<number | null>(null);

const goBack = () => router.push({ name: "Profile" });

//找不到作品時回列表
watch(notFound, (val) => {
  if (val) router.replace({ name: "Profile" });
});
</script>
