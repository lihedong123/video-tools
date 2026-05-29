<template>
  <footer class="site-footer">
    <ObBlock :ob-info="obInfo" />
    <div>
      <strong>{{ t("brand.name") }}</strong>
      <p>{{ t("footer.description") }}</p>
    </div>
    <div class="footer-links">
      <NuxtLink to="/tools">{{ t("footer.allTools") }}</NuxtLink>
      <NuxtLink to="/best/free-ai-video-generators">{{ t("footer.bestLists") }}</NuxtLink>
      <NuxtLink to="/submit">{{ t("footer.suggestTool") }}</NuxtLink>
      <NuxtLink to="/about">{{ t("footer.contentStandards") }}</NuxtLink>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t } = useI18n();

const obInfo = {
  name: "AppFooter",
  path: "D:\\MyProject\\toolify\\app\\components\\AppFooter.vue"
};
</script>
