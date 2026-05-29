<template>
  <article class="tool-card">
    <ObBlock :ob-info="obInfo" />
    <div class="tool-card-top">
      <span class="tool-logo">{{ tool.logoText }}</span>
      <div>
        <h3>
          <NuxtLink :to="`/tools/${tool.slug}`">{{ tool.name }}</NuxtLink>
        </h3>
        <p>{{ tool.summary }}</p>
      </div>
    </div>
    <div v-if="rank || reason" class="tool-card-context">
      <span v-if="rank" class="rank-badge">#{{ rank }}</span>
      <p v-if="reason">{{ t("bestPage.whyListed", { reason }) }}</p>
    </div>
    <div class="chip-row">
      <span>{{ tool.pricingModel }}</span>
      <span>{{ tool.inputTypes.join(", ") }}</span>
      <span>{{ primaryCategory }}</span>
    </div>
    <p class="fit-line">{{ tool.bestFor }}</p>
    <div class="tool-card-actions">
      <NuxtLink class="text-link" :to="`/tools/${tool.slug}`">{{ t("common.viewDetails") }}</NuxtLink>
      <a class="text-link secondary-link" :href="tool.websiteUrl" target="_blank" rel="noopener">{{ t("common.visitWebsite") }}</a>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Category, Tool } from "../types/catalog";

const props = defineProps<{
  tool: Tool;
  categories: Category[];
  rank?: number;
  reason?: string;
}>();

const { t } = useI18n();
const { categoryName } = useLocalizedContent();

const obInfo = {
  name: "ToolCard",
  path: "D:\\MyProject\\toolify\\app\\components\\ToolCard.vue"
};

const primaryCategory = computed(() => {
  const category = props.categories.find((item) => item.slug === props.tool.categories[0]);
  return category ? categoryName(category) : "";
});
</script>
