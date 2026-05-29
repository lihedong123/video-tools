<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <section class="page-hero compact">
      <p class="eyebrow">{{ t("submit.eyebrow") }}</p>
      <h1>{{ t("submit.title") }}</h1>
      <p>{{ t("submit.intro") }}</p>
    </section>

    <section class="section submit-layout">
      <form class="submit-form" @submit.prevent="prepareSubmission">
        <label>
          {{ t("submit.toolName") }}
          <input v-model="form.toolName" type="text" required :placeholder="t('submit.toolNamePlaceholder')" />
        </label>
        <label>
          {{ t("submit.website") }}
          <input v-model="form.website" type="url" required :placeholder="t('submit.websitePlaceholder')" />
        </label>
        <label>
          {{ t("submit.workflow") }}
          <el-select v-model="workflow" popper-class="toolify-select-popper" :placeholder="t('submit.workflowPlaceholder')">
            <el-option v-for="option in workflowOptions" :key="option.value" :label="option.label" :value="option.value" />
          </el-select>
        </label>
        <label>
          {{ t("submit.pricing") }}
          <input v-model="form.pricing" type="text" required :placeholder="t('submit.pricingPlaceholder')" />
        </label>
        <label>
          {{ t("submit.reason") }}
          <textarea v-model="form.reason" rows="5" required :placeholder="t('submit.reasonPlaceholder')"></textarea>
        </label>
        <button class="button primary" type="submit">{{ t("submit.submitButton") }}</button>
        <div v-if="prepared" class="form-confirmation" role="status">
          <h2>{{ t("submit.confirmationTitle") }}</h2>
          <p>{{ t("submit.confirmationCopy") }}</p>
        </div>
      </form>
      <aside class="content-note">
        <h2>{{ t("submit.lookForTitle") }}</h2>
        <ul>
          <li v-for="item in lookForItems" :key="item">{{ item }}</li>
        </ul>
        <h2>{{ t("submit.processTitle") }}</h2>
        <ol>
          <li v-for="item in processItems" :key="item">{{ item }}</li>
        </ol>
      </aside>
    </section>
  </div>
</template>

<script setup lang="ts">
const obInfo = {
  name: "SubmitPage",
  path: "D:\\MyProject\\toolify\\app\\pages\\submit.vue"
};

const { locale, t } = useI18n();

const workflowOptionKeys = ["generation", "editing", "avatar", "subtitles", "social"];
const lookForItemKeys = ["workflow", "pricing", "usage", "evidence"];
const processItemKeys = ["review", "compare", "publish"];

const workflowOptions = computed(() => workflowOptionKeys.map((key) => ({
  value: key,
  label: t(`submit.workflowOptions.${key}`)
})));

const workflow = ref(workflowOptionKeys[0]);
const prepared = ref(false);
const form = ref({
  toolName: "",
  website: "",
  pricing: "",
  reason: ""
});

const lookForItems = computed(() => lookForItemKeys.map((key) => t(`submit.lookForItems.${key}`)));
const processItems = computed(() => processItemKeys.map((key) => t(`submit.processItems.${key}`)));

function prepareSubmission() {
  prepared.value = true;
}

useSeoMeta({
  title: () => t("submit.seoTitle"),
  description: () => t("submit.seoDescription")
});

useHead({
  htmlAttrs: {
    lang: () => locale.value
  }
});
</script>
