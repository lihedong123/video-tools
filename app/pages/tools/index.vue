<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <section class="page-hero compact">
      <p class="eyebrow">{{ t("toolsPage.eyebrow") }}</p>
      <h1>{{ t("toolsPage.title") }}</h1>
      <p>{{ t("toolsPage.intro") }}</p>
    </section>

    <ToolFilters :model="filters" :categories="categories" :input-types="inputTypes" :use-cases="useCases" @update="filters = $event" />

    <section class="section tight">
      <div class="result-bar">
        <strong>{{ t("common.toolsCount", { count: filteredTools.length }) }}</strong>
        <button type="button" class="link-button" @click="resetFilters">{{ t("toolsPage.resetFilters") }}</button>
      </div>
      <div v-if="appliedFilters.length" class="applied-filters" :aria-label="t('toolsPage.appliedFilters')">
        <span>{{ t("toolsPage.appliedFilters") }}</span>
        <button v-for="item in appliedFilters" :key="item.key" type="button" @click="clearFilter(item.key)">
          {{ item.label }}
        </button>
      </div>
      <div v-if="filteredTools.length" class="tool-grid">
        <ToolCard v-for="tool in filteredTools" :key="tool.slug" :tool="tool" :categories="categories" />
      </div>
      <div v-else class="empty-state">
        <h2>{{ t("toolsPage.emptyTitle") }}</h2>
        <p>{{ t("toolsPage.emptyCopy") }}</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { categories, tools } from "../../data/catalog";

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const { categoryName } = useLocalizedContent();

const obInfo = {
  name: "ToolsIndexPage",
  path: "D:\\MyProject\\toolify\\app\\pages\\tools\\index.vue"
};

const filters = ref({
  // The site search JSON-LD points to /tools?search=...
  // Reading the query here makes that public search entry land on a real filtered list.
  search: typeof route.query.search === "string" ? route.query.search : "",
  category: typeof route.query.category === "string" ? route.query.category : "",
  freePlan: typeof route.query.freePlan === "string" ? route.query.freePlan : "",
  inputType: typeof route.query.inputType === "string" ? route.query.inputType : "",
  useCase: typeof route.query.useCase === "string" ? route.query.useCase : ""
});

const inputTypes = [...new Set(tools.flatMap((tool) => tool.inputTypes))].sort();
const useCases = [...new Set(tools.flatMap((tool) => tool.outputUseCases))].sort();

const filteredTools = computed(() => {
  const search = filters.value.search.trim().toLowerCase();
  return tools.filter((tool) => {
    const freeMatch = filters.value.freePlan === ""
      || (filters.value.freePlan === "free" && ["Free", "Freemium"].includes(tool.pricingModel))
      || (filters.value.freePlan === "paid" && !["Free", "Freemium"].includes(tool.pricingModel));
    const searchTarget = [
      tool.name,
      tool.summary,
      tool.tags.join(" "),
      tool.inputTypes.join(" "),
      tool.outputUseCases.join(" "),
      tool.bestFor
    ].join(" ").toLowerCase();
    return (!search || searchTarget.includes(search))
      && (!filters.value.category || tool.categories.includes(filters.value.category))
      && freeMatch
      && (!filters.value.inputType || tool.inputTypes.includes(filters.value.inputType))
      && (!filters.value.useCase || tool.outputUseCases.includes(filters.value.useCase));
  });
});
const appliedFilters = computed(() => {
  const items: { key: keyof typeof filters.value; label: string }[] = [];
  if (filters.value.search) {
    items.push({ key: "search", label: filters.value.search });
  }
  if (filters.value.category) {
    const category = categories.find((item) => item.slug === filters.value.category);
    items.push({ key: "category", label: category ? categoryName(category) : filters.value.category });
  }
  if (filters.value.freePlan) {
    items.push({
      key: "freePlan",
      label: filters.value.freePlan === "free" ? t("filters.freeOrFreemium") : t("filters.paidOrLimited")
    });
  }
  if (filters.value.inputType) {
    items.push({ key: "inputType", label: filters.value.inputType });
  }
  if (filters.value.useCase) {
    items.push({ key: "useCase", label: filters.value.useCase });
  }
  return items;
});

function resetFilters() {
  filters.value = {
    search: "",
    category: "",
    freePlan: "",
    inputType: "",
    useCase: ""
  };
}

function clearFilter(key: keyof typeof filters.value) {
  filters.value = {
    ...filters.value,
    [key]: ""
  };
}

watch(filters, (value) => {
  const query = Object.fromEntries(Object.entries(value).filter(([, item]) => item));
  router.replace({ query });
}, { deep: true });

useSeoMeta({
  title: () => t("toolsPage.seoTitle"),
  description: () => t("toolsPage.seoDescription")
});
</script>
