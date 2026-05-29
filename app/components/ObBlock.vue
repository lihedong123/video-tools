<template>
  <span class="ob-block" aria-hidden="true" :data-ob="obInfo.name"></span>
</template>

<script setup lang="ts">
defineProps<{
  obInfo: {
    name: string;
    path: string;
  };
}>();
</script>

