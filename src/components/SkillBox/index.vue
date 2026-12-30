<template>
  <div class="lineBox">
    <div class="skillHead">
      <h4>{{ value.name }}</h4>
      <span class="skillLevel">{{ value.label }}</span>
    </div>
    <div
      class="skillLine"
      role="img"
      :aria-label="value.label"
    >
      <span
        v-for="n in MAX_LEVEL"
        :key="n"
        :class="['skillStep', n <= value.level && 'skillStep-on']"
        :style="{ '--step': n - 1 }"
      ></span>
    </div>
    <div class="skillMeta" v-if="value.meta">{{ value.meta }}</div>
    <p v-if="value.text">{{ value.text }}</p>
  </div>
</template>

<script setup lang="ts">
const MAX_LEVEL = 5;

defineProps<{
  value: {
    name: string;
    level: number; //1~5，定義見語言檔 About.Skill.level
    label: string;
    meta?: string;
    text?: string;
  };
}>();
</script>
