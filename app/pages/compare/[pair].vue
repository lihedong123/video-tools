<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <section class="page-hero compact">
      <p class="eyebrow">{{ t("comparePage.eyebrow") }}</p>
      <h1>{{ t("comparePage.title", { a: toolA.name, b: toolB.name }) }}</h1>
      <p>{{ comparison.summary }}</p>
    </section>

    <section class="section detail-grid">
      <article class="decision-card">
        <h2>{{ t("comparePage.chooseIf", { name: toolA.name }) }}</h2>
        <p>{{ comparison.chooseAIf }}</p>
      </article>
      <article class="decision-card">
        <h2>{{ t("comparePage.chooseIf", { name: toolB.name }) }}</h2>
        <p>{{ comparison.chooseBIf }}</p>
      </article>
    </section>

    <section class="section">
      <div class="section-heading">
        <p class="eyebrow">{{ t("comparePage.tableEyebrow") }}</p>
        <h2>{{ t("comparePage.tableTitle") }}</h2>
      </div>
      <ComparisonTable :tool-a="toolA" :tool-b="toolB" :signals="comparison.signals" />
    </section>

    <section class="section final-recommendation">
      <div class="section-heading">
        <p class="eyebrow">{{ t("comparePage.finalTitle") }}</p>
        <h2>{{ t("comparePage.finalTitle") }}</h2>
        <p>{{ finalRecommendation }}</p>
      </div>
      <div class="related-links">
        <NuxtLink v-for="item in relatedLinks" :key="item.to" :to="item.to">{{ item.label }}</NuxtLink>
      </div>
    </section>

    <FaqBlock :title="t('comparePage.faqTitle')" :items="localizedFaqs" />
  </div>
</template>

<script setup lang="ts">
import { findComparison, findTool } from "../../data/catalog";

const route = useRoute();
const comparison = findComparison(String(route.params.pair));
const toolA = findTool(comparison.toolA);
const toolB = findTool(comparison.toolB);
const { locale, t } = useI18n();
const { faqItems } = useLocalizedContent();

const obInfo = {
  name: "ComparePage",
  path: "D:\\MyProject\\toolify\\app\\pages\\compare\\[pair].vue"
};

const localizedFaqs = computed(() => faqItems());
const finalRecommendation = computed(() => t("comparePage.finalCopy", {
  a: toolA.name,
  b: toolB.name,
  aReason: locale.value === "zh" ? comparison.chooseAIf : comparison.chooseAIf.toLowerCase(),
  bReason: locale.value === "zh" ? comparison.chooseBIf : comparison.chooseBIf.toLowerCase()
}));
const relatedLinks = computed(() => comparison.relatedLinks.map((link) => ({
  to: link,
  label: relatedLinkLabel(link)
})));

function relatedLinkLabel(link: string) {
  if (link.startsWith("/tools/")) {
    const relatedTool = findTool(link.replace("/tools/", ""));
    return t("comparePage.toolProfile", { name: relatedTool.name });
  }
  if (link.startsWith("/alternatives/")) {
    const relatedTool = findTool(link.replace("/alternatives/", ""));
    return t("comparePage.alternativesFor", { name: relatedTool.name });
  }
  return t("comparePage.bestFreeList");
}

useSeoMeta({
  title: comparison.seoTitle,
  description: comparison.seoDescription
});
</script>
