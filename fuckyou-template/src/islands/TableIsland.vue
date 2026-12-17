<script setup lang="ts">
import MathText from './MathText.vue'

defineProps<{ head: string[]; rows: string[][] }>()
</script>

<template>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th v-for="(cell, index) in head" :key="index"><MathText :text="cell" /></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in rows" :key="rowIndex">
          <td v-for="(cell, cellIndex) in row" :key="cellIndex"><MathText :text="cell" /></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
