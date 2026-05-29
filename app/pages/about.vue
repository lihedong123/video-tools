<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <section class="page-hero compact">
      <p class="eyebrow">{{ t("about.eyebrow") }}</p>
      <h1>{{ t("about.title") }}</h1>
      <p>{{ t("about.intro") }}</p>
    </section>

    <section class="section standards-grid">
      <article>
        <h2>{{ t("about.sections.includeTitle") }}</h2>
        <p>{{ t("about.sections.includeCopy") }}</p>
      </article>
      <article>
        <h2>{{ t("about.sections.compareTitle") }}</h2>
        <p>{{ t("about.sections.compareCopy") }}</p>
      </article>
      <article>
        <h2>{{ t("about.sections.updatesTitle") }}</h2>
        <p>{{ t("about.sections.updatesCopy") }}</p>
      </article>
      <article>
        <h2>{{ t("about.sections.sponsorTitle") }}</h2>
        <p>{{ t("about.sections.sponsorCopy") }}</p>
      </article>
      <article>
        <h2>{{ t("about.sections.submitTitle") }}</h2>
        <p>{{ t("about.sections.submitCopy") }}</p>
        <NuxtLink class="text-link" to="/submit">{{ t("footer.suggestTool") }}</NuxtLink>
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n();

const obInfo = {
  name: "AboutPage",
  path: "D:\\MyProject\\toolify\\app\\pages\\about.vue"
};

useSeoMeta({
  title: () => t("about.seoTitle"),
  description: () => t("about.seoDescription")
});
</script>
