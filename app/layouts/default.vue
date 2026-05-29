<template>
  <div>
    <ObBlock :ob-info="obInfo" />
    <AppHeader />
    <main>
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const obInfo = {
  name: "DefaultLayout",
  path: "D:\\MyProject\\toolify\\app\\layouts\\default.vue"
};
</script>

