<template>
  <base-card
    padding="none"
    hover
    @click="$emit('click')"
  >
    <div class="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
      <img
        :src="resource.image"
        :alt="resource.name"
        class="w-full h-full object-cover"
      />
    </div>
    
    <div class="p-5 space-y-3">
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <h3 class="font-semibold text-lg text-foreground">{{ resource.name }}</h3>
          <p class="text-sm text-muted-foreground mt-1">{{ resource.location }}</p>
        </div>
        <span
          :class="[
            'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0',
            resource.available
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          ]"
        >
          {{ resource.available ? 'Доступно' : 'Занято' }}
        </span>
      </div>

      <p class="text-sm text-muted-foreground line-clamp-2">
        {{ resource.description }}
      </p>

      <div class="flex flex-wrap gap-2">
        <span
          v-for="amenity in resource.amenities.slice(0, 3)"
          :key="amenity"
          class="inline-flex items-center px-2 py-1 rounded-md bg-secondary text-xs text-secondary-foreground"
        >
          {{ amenity }}
        </span>
        <span
          v-if="resource.amenities.length > 3"
          class="inline-flex items-center px-2 py-1 rounded-md bg-secondary text-xs text-secondary-foreground"
        >
          +{{ resource.amenities.length - 3 }}
        </span>
      </div>

      <div class="flex items-center justify-between pt-3 border-t border-border">
        <div class="text-2xl font-bold text-primary">{{ resource.price }} ₽</div>
        <slot name="action">
          <base-button variant="primary" size="sm" @click.stop="$emit('book')">
            Забронировать
          </base-button>
        </slot>
      </div>
    </div>
  </base-card>
</template>

<script setup>
import BaseCard from './BaseCard.vue'
import BaseButton from './BaseButton.vue'

defineProps({
  resource: {
    type: Object,
    required: true
  }
})

defineEmits(['click', 'book'])
</script>
