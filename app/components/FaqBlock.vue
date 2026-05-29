<template>
  <section class="section faq-section">
    <ObBlock :ob-info="obInfo" />
    <div class="section-heading">
      <p class="eyebrow">{{ t("faq.eyebrow") }}</p>
      <h2>{{ t("faq.heading") }}</h2>
      <p>{{ title }}</p>
    </div>
    <div class="faq-list">
      <details v-for="item in items" :key="item.question">
        <summary>{{ item.question }}</summary>
        <p>{{ item.answer }}</p>
      </details>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  items: Array<{
    question: string;
    answer: string;
  }>;
}>();

const { t } = useI18n();

const obInfo = {
  name: "FaqBlock",
  path: "D:\\MyProject\\toolify\\app\\components\\FaqBlock.vue"
};
</script>
