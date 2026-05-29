<template>
  <header class="site-header">
    <ObBlock :ob-info="obInfo" />
    <NuxtLink class="brand" to="/">
      <span class="brand-mark">TV</span>
      <span>{{ t("brand.name") }}</span>
    </NuxtLink>
    <nav class="nav-links" aria-label="Main navigation">
      <NuxtLink to="/tools">{{ t("nav.tools") }}</NuxtLink>
      <NuxtLink to="/best/free-ai-video-generators">{{ t("nav.bestFree") }}</NuxtLink>
      <NuxtLink to="/submit">{{ t("nav.suggest") }}</NuxtLink>
      <NuxtLink to="/about">{{ t("nav.about") }}</NuxtLink>
    </nav>
    <button class="language-toggle" type="button" @click="toggleLocale">
      {{ locale === "en" ? t("nav.switchToChinese") : t("nav.switchToEnglish") }}
    </button>
  </header>
</template>

<script setup lang="ts">
const { locale, setLocale, t } = useI18n();

const obInfo = {
  name: "AppHeader",
  path: "D:\\MyProject\\toolify\\app\\components\\AppHeader.vue"
};

function toggleLocale() {
  setLocale(locale.value === "en" ? "zh" : "en");
}
</script>
