<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">{{ t("home.eyebrow") }}</p>
        <h1>{{ t("home.title") }}</h1>
        <p class="hero-text">{{ t("home.intro") }}</p>
        <div class="hero-actions">
          <NuxtLink class="button primary" to="/tools">{{ t("home.primaryAction") }}</NuxtLink>
          <NuxtLink class="button secondary" to="/submit">{{ t("home.secondaryAction") }}</NuxtLink>
        </div>
      </div>
      <aside class="hero-panel" :aria-label="t('home.panelLabel')">
        <h2>{{ t("home.panelTitle") }}</h2>
        <ul>
          <li>{{ t("home.panelItems.plan") }}</li>
          <li>{{ t("home.panelItems.inputs") }}</li>
          <li>{{ t("home.panelItems.workflow") }}</li>
          <li>{{ t("home.panelItems.usage") }}</li>
        </ul>
      </aside>
    </section>

    <section class="section">
      <div class="section-heading">
        <p class="eyebrow">{{ t("home.categoryEyebrow") }}</p>
        <h2>{{ t("home.categoryTitle") }}</h2>
      </div>
      <div class="category-grid">
        <NuxtLink v-for="category in localizedCategories" :key="category.slug" class="category-card" :to="`/categories/${category.slug}`">
          <h3>{{ category.name }}</h3>
          <p>{{ category.summary }}</p>
          <span>{{ category.tags.join(" / ") }}</span>
        </NuxtLink>
      </div>
    </section>

    <GuideGrid :title="t('home.guideTitle')" :intro="t('home.guideIntro')" :cards="localizedGuideCards" />

    <section class="section">
      <div class="section-heading">
        <p class="eyebrow">{{ t("home.featuredEyebrow") }}</p>
        <h2>{{ t("home.featuredTitle") }}</h2>
      </div>
      <div class="tool-grid">
        <ToolCard v-for="tool in featuredTools" :key="tool.slug" :tool="tool" :categories="categories" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { categories, tools } from "../data/catalog";

const { t } = useI18n();
const { guideCards, localizedCategory } = useLocalizedContent();

const obInfo = {
  name: "HomePage",
  path: "D:\\MyProject\\toolify\\app\\pages\\index.vue"
};

const featuredTools = tools.slice(0, 8);
const localizedCategories = computed(() => categories.map((category) => localizedCategory(category)));
const localizedGuideCards = computed(() => guideCards());

useSeoMeta({
  title: () => t("home.seoTitle"),
  description: () => t("home.seoDescription")
});

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "AI Video Stack",
        url: "https://aivideostack.com",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://aivideostack.com/tools?search={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      })
    }
  ]
});
</script>
