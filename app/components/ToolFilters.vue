<template>
  <form class="filter-panel" @submit.prevent>
    <ObBlock :ob-info="obInfo" />
    <label>
      {{ t("filters.search") }}
      <input :value="model.search" type="search" :placeholder="t('filters.searchPlaceholder')" @input="update('search', ($event.target as HTMLInputElement).value)" />
    </label>
    <label>
      {{ t("filters.category") }}
      <el-select :model-value="model.category" popper-class="toolify-select-popper" :placeholder="t('filters.allCategories')" @update:model-value="update('category', $event)">
        <el-option :label="t('filters.allCategories')" value="" />
        <el-option v-for="category in categories" :key="category.slug" :label="categoryName(category)" :value="category.slug" />
      </el-select>
    </label>
    <label>
      {{ t("filters.freePlan") }}
      <el-select :model-value="model.freePlan" popper-class="toolify-select-popper" :placeholder="t('filters.anyPlan')" @update:model-value="update('freePlan', $event)">
        <el-option :label="t('filters.anyPlan')" value="" />
        <el-option :label="t('filters.freeOrFreemium')" value="free" />
        <el-option :label="t('filters.paidOrLimited')" value="paid" />
      </el-select>
    </label>
    <label>
      {{ t("filters.inputType") }}
      <el-select :model-value="model.inputType" popper-class="toolify-select-popper" :placeholder="t('filters.anyInput')" @update:model-value="update('inputType', $event)">
        <el-option :label="t('filters.anyInput')" value="" />
        <el-option v-for="input in inputTypes" :key="input" :label="input" :value="input" />
      </el-select>
    </label>
    <label>
      {{ t("filters.useCase") }}
      <el-select :model-value="model.useCase" filterable popper-class="toolify-select-popper" :placeholder="t('filters.anyUseCase')" @update:model-value="update('useCase', $event)">
        <el-option :label="t('filters.anyUseCase')" value="" />
        <el-option v-for="useCase in useCases" :key="useCase" :label="useCase" :value="useCase" />
      </el-select>
    </label>
  </form>
</template>

<script setup lang="ts">
import type { Category } from "../types/catalog";

const props = defineProps<{
  model: {
    search: string;
    category: string;
    freePlan: string;
    inputType: string;
    useCase: string;
  };
  categories: Category[];
  inputTypes: string[];
  useCases: string[];
}>();

const emit = defineEmits<{
  update: [value: typeof props.model];
}>();

const { t } = useI18n();
const { categoryName } = useLocalizedContent();

const obInfo = {
  name: "ToolFilters",
  path: "D:\\MyProject\\toolify\\app\\components\\ToolFilters.vue"
};

function update(key: keyof typeof props.model, value: string) {
  emit("update", {
    ...props.model,
    [key]: value
  });
}
</script>
