<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <section class="page-hero compact">
      <p class="eyebrow">{{ t("categoryPage.eyebrow") }}</p>
      <h1>{{ localizedCategoryData.name }}</h1>
      <p>{{ localizedCategoryData.summary }}</p>
      <div class="chip-row">
        <span v-for="tag in localizedCategoryData.tags" :key="tag">{{ tag }}</span>
      </div>
    </section>

    <GuideGrid :title="t('categoryPage.guideTitle')" :intro="t('categoryPage.guideIntro')" :cards="localizedGuideCards" />

    <section class="section">
      <div class="section-heading">
        <p class="eyebrow">{{ t("common.toolsCount", { count: categoryTools.length }) }}</p>
        <h2>{{ t("categoryPage.toolsTitle", { name: localizedCategoryData.name }) }}</h2>
      </div>
      <div class="tool-grid">
        <ToolCard v-for="tool in categoryTools" :key="tool.slug" :tool="tool" :categories="categories" />
      </div>
    </section>

    <section class="section related-panel">
      <div>
        <p class="eyebrow">{{ t("bestPage.relatedTitle") }}</p>
        <h2>{{ t("categoryPage.guideTitle") }}</h2>
        <p>{{ t("categoryPage.guideIntro") }}</p>
      </div>
      <div class="related-links">
        <NuxtLink v-for="item in relatedCollections" :key="item.slug" :to="`/best/${item.slug}`">{{ item.title }}</NuxtLink>
      </div>
    </section>

    <FaqBlock :title="t('categoryPage.faqTitle')" :items="localizedFaqs" />
  </div>
</template>

<script setup lang="ts">
import { categories, findCategory, findCollection, toolsByCategory } from "../../data/catalog";

const route = useRoute();
const category = findCategory(String(route.params.slug));
const categoryTools = toolsByCategory(category.slug);
const { t } = useI18n();
const { faqItems, guideCards, localizedCategory } = useLocalizedContent();

const obInfo = {
  name: "CategoryPage",
  path: "D:\\MyProject\\toolify\\app\\pages\\categories\\[slug].vue"
};

const localizedCategoryData = computed(() => localizedCategory(category));
const localizedGuideCards = computed(() => guideCards());
const localizedFaqs = computed(() => faqItems());
const relatedCollections = computed(() => category.relatedCollections.map((slug) => ({
  slug,
  title: t(`catalog.collections.${findCollection(slug).slug}.title`)
})));

useSeoMeta({
  title: () => localizedCategoryData.value.name,
  description: () => localizedCategoryData.value.summary
});
</script>
