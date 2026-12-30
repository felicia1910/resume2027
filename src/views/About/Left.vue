<template>
  <div class="smallLeftBox">
    <div class="title">
      <i class="fas fa-book"></i>{{ $t("About.Introduce.name") }}
    </div>
    <div class="about-box about-intro">
      <p>{{ $t("About.Introduce.text.fir") }}</p>
      <p>{{ $t("About.Introduce.text.sec") }}</p>
      <p>{{ $t("About.Introduce.text.thir") }}</p>
      <p>{{ $t("About.Introduce.text.four") }}</p>
    </div>

    <div class="title">
      <i class="fas fa-briefcase"></i>{{ $t("About.Experience.name") }}
    </div>
    <div class="myWorks">
      <div class="workBox" v-for="v in work" :key="v.time">
        <div class="colorBox"></div>
        <div class="workBox-detail">
          <div class="company">{{ v.title }}</div>
          <div>{{ v.name }}</div>
          <div class="workTime">{{ v.time }}</div>
          <ul class="work">
            <li v-for="(text, k) in v.texts" :key="k">{{ text }}</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="title">
      <i class="fab fa-wpforms"></i>{{ $t("About.Skill.name") }}
    </div>
    <ul class="skillLegend">
      <li v-for="n in 5" :key="n">
        <b>{{ n }} {{ $t(`About.Skill.level.l${n}.name`) }}</b>
        {{ $t(`About.Skill.level.l${n}.desc`) }}
      </li>
    </ul>
    <div class="about-box-grid2">
      <SkillBox v-for="(v, k) in skill" :key="k" :value="v" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import SkillBox from "@/components/SkillBox/index.vue";

const { t } = useI18n();

//工作經歷：最新的排在最上面
const work = computed(() =>
  [
    { id: "five", time: `2023/06 – ${t("About.Experience.present")}` },
    { id: "four", time: "2018/12 – 2023/06" },
    { id: "thir", time: "2017/03 – 2018/07" },
    { id: "sec", time: "2015/12 – 2017/01" },
    { id: "fir", time: "2013/07 – 2013/09" },
  ].map(({ id, time }) => ({
    time,
    name: t(`About.Experience.${id}.name`),
    title: t(`About.Experience.${id}.title`),
    //語言檔內以換行分隔每一項工作內容
    texts: t(`About.Experience.${id}.text`).split("\n"),
  }))
);

//專業技能：level 為 1~5，等級定義會顯示在畫面上
const skill = computed(() =>
  [
    { id: "html", level: 5 },
    { id: "dev", level: 4 },
    { id: "ui", level: 4 },
    { id: "other", level: 2 },
  ].map(({ id, level }) => ({
    level,
    label: `${t(`About.Skill.level.l${level}.name`)} ${level}/5`,
    name: t(`About.Skill.${id}.name`),
    meta: t(`About.Skill.${id}.meta`),
    text: t(`About.Skill.${id}.text`),
  }))
);
</script>
