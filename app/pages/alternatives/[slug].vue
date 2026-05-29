<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <section class="page-hero compact">
      <p class="eyebrow">{{ t("alternativesPage.eyebrow") }}</p>
      <h1>{{ t("alternativesPage.title", { name: tool.name }) }}</h1>
      <p>{{ t("alternativesPage.intro") }}</p>
    </section>

    <section class="section detail-grid">
      <article class="decision-card">
        <h2>{{ t("alternativesPage.keepTitle", { name: tool.name }) }}</h2>
        <p>{{ tool.chooseIf }}</p>
      </article>
      <article class="decision-card">
        <h2>{{ t("alternativesPage.switchTitle") }}</h2>
        <p>{{ tool.considerAlternativesIf }}</p>
      </article>
      <article class="decision-card">
        <h2>{{ t("alternativesPage.comparisonTitle") }}</h2>
        <p>{{ t("alternativesPage.comparisonIntro", { name: tool.name }) }}</p>
      </article>
    </section>

    <section class="section reason-list">
      <article v-for="reason in localizedReasons" :key="reason.title" class="reason-card">
        <h2>{{ reason.title }}</h2>
        <p>{{ reason.copy }}</p>
        <div class="tool-grid small">
          <ToolCard v-for="item in reason.tools" :key="item.slug" :tool="item" :categories="categories" />
        </div>
      </article>
    </section>

    <section class="section">
      <div class="section-heading">
        <p class="eyebrow">{{ t("alternativesPage.comparisonTitle") }}</p>
        <h2>{{ t("alternativesPage.comparisonIntro", { name: tool.name }) }}</h2>
      </div>
      <div class="table-scroll">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>{{ t("comparisonTable.signal") }}</th>
              <th v-for="item in comparisonTools" :key="item.slug">{{ item.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>{{ t("toolDetail.bestFor") }}</th>
              <td v-for="item in comparisonTools" :key="`${item.slug}-best`">{{ item.bestFor }}</td>
            </tr>
            <tr>
              <th>{{ t("toolDetail.freePlan") }}</th>
              <td v-for="item in comparisonTools" :key="`${item.slug}-free`">{{ item.freePlan }}</td>
            </tr>
            <tr>
              <th>{{ t("toolDetail.watermark") }}</th>
              <td v-for="item in comparisonTools" :key="`${item.slug}-watermark`">{{ item.watermark }}</td>
            </tr>
            <tr>
              <th>{{ t("toolDetail.commercialUse") }}</th>
              <td v-for="item in comparisonTools" :key="`${item.slug}-commercial`">{{ item.commercialUse }}</td>
            </tr>
            <tr>
              <th>{{ t("toolDetail.inputTypes") }}</th>
              <td v-for="item in comparisonTools" :key="`${item.slug}-inputs`">{{ item.inputTypes.join(", ") }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <FaqBlock :title="t('alternativesPage.faqTitle')" :items="localizedFaqs" />
  </div>
</template>

<script setup lang="ts">
import { categories, findAlternativePage, findTool } from "../../data/catalog";

const route = useRoute();
const tool = findTool(String(route.params.slug));
const page = findAlternativePage(tool.slug);
const { t } = useI18n();
const { faqItems } = useLocalizedContent();

const obInfo = {
  name: "AlternativesPage",
  path: "D:\\MyProject\\toolify\\app\\pages\\alternatives\\[slug].vue"
};

const reasonKeys = ["cheaper", "easier", "useCase"];
const localizedReasons = computed(() => page.reasons.map((reason, index) => {
  const key = reasonKeys[index];
  return {
    ...reason,
    title: t(`alternativesPage.reasonTitles.${key}`),
    copy: t(`alternativesPage.reasonCopies.${key}`, { name: tool.name }),
    tools: toolsForReason(reason.tools, index)
  };
}));
const comparisonTools = computed(() => [
  tool,
  ...uniqueAlternativeSlugs.value.slice(0, 3).map((slug) => findTool(slug))
]);
const localizedFaqs = computed(() => faqItems());
const uniqueAlternativeSlugs = computed(() => [...new Set(page.reasons.flatMap((reason) => reason.tools))]);

function toolsForReason(slugs: string[], index: number) {
  const uniqueSlugs = [...new Set(slugs)];
  const selected = uniqueSlugs[index] ? [uniqueSlugs[index]] : uniqueSlugs.slice(0, 1);
  return selected.map((slug) => findTool(slug));
}

useSeoMeta({
  title: () => t("alternativesPage.seoTitle", { name: tool.name }),
  description: () => t("alternativesPage.seoDescription", { name: tool.name })
});
</script>
