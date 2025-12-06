<template>
  <base-card padding="md">
    <div class="space-y-2">
      <div class="text-sm text-muted-foreground">{{ title }}</div>
      <div :class="['text-3xl font-bold', valueColor]">{{ value }}</div>
      <div v-if="subtitle" class="text-xs text-muted-foreground">
        {{ subtitle }}
      </div>
    </div>
  </base-card>
</template>

<script setup>
import BaseCard from './BaseCard.vue'

defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  subtitle: String,
  valueColor: {
    type: String,
    default: 'text-primary'
  }
})
</script>
