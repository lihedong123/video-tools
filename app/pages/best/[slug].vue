<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <section class="page-hero compact">
      <p class="eyebrow">{{ t("bestPage.eyebrow") }}</p>
      <h1>{{ collectionTitle }}</h1>
      <p>{{ collectionSummary }}</p>
    </section>

    <section class="section criteria-section">
      <div class="section-heading">
        <p class="eyebrow">{{ t("bestPage.rankingEyebrow") }}</p>
        <h2>{{ t("bestPage.rankingTitle") }}</h2>
        <p>{{ t("bestPage.rankingIntro") }}</p>
      </div>
      <ul class="criteria-list">
        <li v-for="criterion in selectionCriteria" :key="criterion">{{ criterion }}</li>
      </ul>
    </section>

    <GuideGrid :title="t('bestPage.guideTitle')" :intro="t('bestPage.guideIntro')" :cards="localizedGuideCards" />

    <section class="section">
      <div class="tool-grid">
        <ToolCard
          v-for="item in rankedTools"
          :key="item.tool.slug"
          :tool="item.tool"
          :categories="categories"
          :rank="item.rank"
          :reason="item.reason"
        />
      </div>
    </section>

    <section class="section related-panel">
      <div>
        <p class="eyebrow">{{ t("bestPage.relatedTitle") }}</p>
        <h2>{{ t("bestPage.guideTitle") }}</h2>
        <p>{{ t("bestPage.relatedIntro") }}</p>
      </div>
      <div class="related-links">
        <NuxtLink to="/tools">{{ t("footer.allTools") }}</NuxtLink>
        <NuxtLink to="/categories/ai-video-generators">{{ t("catalog.categories.ai-video-generators.name") }}</NuxtLink>
        <NuxtLink to="/categories/ai-social-video-tools">{{ t("catalog.categories.ai-social-video-tools.name") }}</NuxtLink>
      </div>
    </section>

    <FaqBlock :title="t('bestPage.faqTitle')" :items="localizedFaqs" />
  </div>
</template>

<script setup lang="ts">
import { categories, findCollection, findTool } from "../../data/catalog";
import type { Tool } from "../../types/catalog";

const route = useRoute();
const collection = findCollection(String(route.params.slug));
const collectionTools = collection.tools.map((slug) => findTool(slug));
const { locale, t } = useI18n();
const { faqItems, guideCards, textArray } = useLocalizedContent();

const obInfo = {
  name: "BestPage",
  path: "D:\\MyProject\\toolify\\app\\pages\\best\\[slug].vue"
};

const collectionTitle = computed(() => t(`catalog.collections.${collection.slug}.title`));
const collectionSummary = computed(() => t(`catalog.collections.${collection.slug}.summary`));
const localizedGuideCards = computed(() => guideCards());
const localizedFaqs = computed(() => faqItems());
const selectionCriteria = computed(() => textArray(`catalog.collections.${collection.slug}.criteria`));
const rankedTools = computed(() => collectionTools.map((tool, index) => ({
  tool,
  rank: index + 1,
  reason: collectionReason(tool)
})));

function collectionReason(tool: Tool) {
  const inputText = tool.inputTypes.join(locale.value === "zh" ? "、" : ", ");
  if (locale.value === "zh") {
    const access = ["Free", "Freemium"].includes(tool.pricingModel) ? "有免费或试用入口" : "访问模式清楚";
    return `${access}，适合${tool.outputUseCases[0]}，并支持 ${inputText} 输入`;
  }
  const access = ["Free", "Freemium"].includes(tool.pricingModel) ? "has a free or freemium entry point" : "has a clear access model";
  return `${access}, fits ${tool.outputUseCases[0].toLowerCase()}, and supports ${inputText} inputs`;
}

useSeoMeta({
  title: () => collectionTitle.value,
  description: () => collectionSummary.value
});
</script>
