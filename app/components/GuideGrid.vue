<template>
  <section class="section guide-section">
    <ObBlock :ob-info="obInfo" />
    <div class="section-heading">
      <p class="eyebrow">{{ t("guide.eyebrow") }}</p>
      <h2>{{ title }}</h2>
      <p>{{ intro }}</p>
    </div>
    <div class="guide-grid">
      <article v-for="card in cards" :key="card.title" class="guide-card">
        <h3>{{ card.title }}</h3>
        <p>{{ card.copy }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  intro: string;
  cards: Array<{
    title: string;
    copy: string;
  }>;
}>();

const { t } = useI18n();

const obInfo = {
  name: "GuideGrid",
  path: "D:\\MyProject\\toolify\\app\\components\\GuideGrid.vue"
};
</script>
