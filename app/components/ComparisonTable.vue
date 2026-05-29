<template>
  <div class="table-scroll">
    <ObBlock :ob-info="obInfo" />
    <table class="comparison-table">
      <thead>
        <tr>
          <th>{{ t("comparisonTable.signal") }}</th>
          <th>{{ toolA.name }}</th>
          <th>{{ toolB.name }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="signal in signals" :key="signal.label">
          <th>{{ signal.label }}</th>
          <td>{{ signal.toolA }}</td>
          <td>{{ signal.toolB }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import type { ComparisonSignal, Tool } from "../types/catalog";

defineProps<{
  toolA: Tool;
  toolB: Tool;
  signals: ComparisonSignal[];
}>();

const { t } = useI18n();

const obInfo = {
  name: "ComparisonTable",
  path: "D:\\MyProject\\toolify\\app\\components\\ComparisonTable.vue"
};
</script>
