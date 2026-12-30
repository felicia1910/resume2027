<template>
  <div class="smallRightBox">
    <div class="title">
      <i class="fas fa-id-card-alt"></i>{{ $t("About.Contact.name") }}
    </div>
    <div class="myWorks">
      <div class="pingMe">
        <div class="work">flinder410010@gmail.com</div>
        <div class="work">0925-752-586</div>
      </div>
    </div>

    <div class="title">
      <i class="fas fa-graduation-cap"></i>{{ $t("About.Education.name") }}
    </div>
    <div class="about-box">
      <div class="eduBox">
        <div class="company">{{ $t("About.Education.training") }}</div>
        <div>{{ $t("About.Education.trainingCourse") }}</div>
        <div class="workTime">2018/07 – 2018/12</div>
      </div>
      <div class="eduBox">
        <div class="company">{{ $t("About.Education.school") }}</div>
        <div>
          {{ $t("About.Education.major") }} ({{ $t("About.Education.degree") }})
        </div>
        <div>{{ $t("About.Education.viceMajor") }}</div>
        <div class="workTime">2015/06</div>
      </div>
    </div>

    <div class="title">
      <i class="fas fa-globe"></i>{{ $t("About.LanguageAbility.name") }}
    </div>
    <div class="about-box">
      <SkillBox v-for="(v, k) in lang" :key="k" :value="v" />
    </div>

    <div class="title">
      <i class="fas fa-id-badge"></i>{{ $t("About.License.name") }}
    </div>
    <div class="myLicense">
      <ul>
        <li>Microsoft Professional Orientation: Front-End Web Developer</li>
        <li>Advanced CSS</li>
        <li>Asynchronous Programming with JavaScript</li>
        <li>Building Functional Prototypes using Node.js</li>
        <li>Introduction to HTML and JavaScript</li>
        <li>Building Interactive Prototypes using JavaScript</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import SkillBox from "@/components/SkillBox/index.vue";

const { t } = useI18n();

const lang = computed(() => [
  {
    name: t("About.LanguageAbility.ch"),
    level: 5,
    label: t("About.LanguageAbility.chLevel"),
  },
  {
    name: t("About.LanguageAbility.en"),
    level: 3,
    label: t("About.LanguageAbility.enLevel"),
  },
]);
</script>
