<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <section class="page-hero tool-detail-hero">
      <div>
        <p class="eyebrow">{{ categoryNames.join(" / ") }}</p>
        <h1>{{ pageTitle }}</h1>
        <p>{{ tool.description }}</p>
        <div class="chip-row">
          <span>{{ tool.pricingModel }}</span>
          <span>{{ tool.inputTypes.join(", ") }}</span>
          <span>{{ t("common.updated", { date: tool.updatedAt }) }}</span>
        </div>
      </div>
      <a class="button primary" :href="tool.websiteUrl" target="_blank" rel="noopener">{{ t("toolDetail.visitWebsite") }}</a>
    </section>

    <section class="section detail-grid">
      <article class="decision-card">
        <h2>{{ t("toolDetail.bestFor") }}</h2>
        <p>{{ tool.bestFor }}</p>
      </article>
      <article class="decision-card">
        <h2>{{ t("toolDetail.notIdealFor") }}</h2>
        <p>{{ tool.notIdealFor }}</p>
      </article>
      <article class="decision-card">
        <h2>{{ t("toolDetail.chooseThisIf") }}</h2>
        <p>{{ tool.chooseIf }}</p>
      </article>
      <article class="decision-card">
        <h2>{{ t("toolDetail.considerAlternativesIf") }}</h2>
        <p>{{ tool.considerAlternativesIf }}</p>
      </article>
    </section>

    <section class="section two-column">
      <article>
        <h2>{{ t("toolDetail.checksTitle") }}</h2>
        <dl class="spec-list">
          <div><dt>{{ t("toolDetail.freePlan") }}</dt><dd>{{ tool.freePlan }}</dd></div>
          <div><dt>{{ t("toolDetail.watermark") }}</dt><dd>{{ tool.watermark }}</dd></div>
          <div><dt>{{ t("toolDetail.commercialUse") }}</dt><dd>{{ tool.commercialUse }}</dd></div>
          <div><dt>{{ t("toolDetail.inputTypes") }}</dt><dd>{{ tool.inputTypes.join(", ") }}</dd></div>
          <div><dt>{{ t("toolDetail.outputUseCases") }}</dt><dd>{{ tool.outputUseCases.join(", ") }}</dd></div>
          <div><dt>{{ t("toolDetail.outputQuality") }}</dt><dd>{{ tool.outputQuality }}</dd></div>
          <div><dt>{{ t("toolDetail.learningCurve") }}</dt><dd>{{ tool.learningCurve }}</dd></div>
        </dl>
      </article>
      <article>
        <h2>{{ t("toolDetail.prosCons") }}</h2>
        <div class="pros-cons">
          <div>
            <h3>{{ t("toolDetail.pros") }}</h3>
            <ul>
              <li v-for="item in tool.pros" :key="item">{{ item }}</li>
            </ul>
          </div>
          <div>
            <h3>{{ t("toolDetail.cons") }}</h3>
            <ul>
              <li v-for="item in tool.cons" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </article>
    </section>

    <section class="section">
      <div class="section-heading">
        <p class="eyebrow">{{ t("toolDetail.alternativesEyebrow") }}</p>
        <h2>{{ t("toolDetail.alternativesTitle", { name: tool.name }) }}</h2>
      </div>
      <div class="tool-grid">
        <ToolCard v-for="item in alternativeTools" :key="item.slug" :tool="item" :categories="categories" />
      </div>
      <NuxtLink class="text-link" :to="`/alternatives/${tool.slug}`">{{ t("toolDetail.alternativesLink") }}</NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
import { categories, findTool } from "../../data/catalog";

const route = useRoute();
const slug = String(route.params.slug);
const tool = findTool(slug);
const { t, locale } = useI18n();
const { categoryName } = useLocalizedContent();

const obInfo = {
  name: "ToolDetailPage",
  path: "D:\\MyProject\\toolify\\app\\pages\\tools\\[slug].vue"
};

const categoryNames = tool.categories.map((categorySlug) => {
  const category = categories.find((item) => item.slug === categorySlug);
  return category ? categoryName(category) : "";
});
const alternativeTools = tool.alternatives.map((alternativeSlug) => findTool(alternativeSlug));
const pageTitle = computed(() => {
  if (locale.value === "zh") {
    return `${tool.name} 评测、价格、功能和替代品`;
  }

  return `${tool.name} Review, Pricing, Features and Alternatives`;
});

useSeoMeta({
  title: tool.seoTitle,
  description: tool.seoDescription
});

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: tool.name,
        applicationCategory: "VideoApplication",
        url: tool.websiteUrl,
        description: tool.summary,
        offers: {
          "@type": "Offer",
          category: tool.pricingModel
        }
      })
    }
  ]
});
</script>
