<template>
  <div v-if="resource" class="max-w-5xl mx-auto space-y-6">
    <base-button variant="ghost" @click="$router.back()">
      ← Назад к ресурсам
    </base-button>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Resource Details -->
      <div class="lg:col-span-2 space-y-6">
        <base-card padding="none">
          <div class="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
            <img
              :src="resource.image"
              :alt="resource.name"
              class="w-full h-full object-cover"
            />
          </div>

          <div class="p-6 space-y-4">
            <div class="flex items-start justify-between">
              <div>
                <h1 class="text-3xl font-bold text-foreground">{{ resource.name }}</h1>
                <p class="text-muted-foreground mt-2">{{ resource.location }}</p>
              </div>
              <span
                :class="[
                  'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
                  resource.available
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                ]"
              >
                {{ resource.available ? 'Доступно' : 'Занято' }}
              </span>
            </div>

            <p class="text-foreground leading-relaxed">{{ resource.description }}</p>

            <div v-if="resource.capacity" class="flex items-center gap-2 text-muted-foreground">
              <span class="font-medium">Вместимость:</span>
              <span>{{ resource.capacity }} человек</span>
            </div>

            <div>
              <h3 class="font-semibold text-foreground mb-3">Удобства</h3>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="amenity in resource.amenities"
                  :key="amenity"
                  class="inline-flex items-center px-3 py-2 rounded-lg bg-secondary text-sm text-secondary-foreground"
                >
                  {{ amenity }}
                </span>
              </div>
            </div>
          </div>
        </base-card>
      </div>

      <!-- Booking Section -->
      <div class="lg:col-span-1">
        <base-card padding="lg" class="sticky top-24">
          <div class="space-y-6">
            <div class="text-center pb-4 border-b border-border">
              <div class="text-3xl font-bold text-primary">{{ resource.price }} ₽</div>
              <p class="text-sm text-muted-foreground mt-1">за {{ getResourceTypeName(resource.type) }}</p>
            </div>

            <base-button
              variant="primary"
              size="lg"
              class="w-full"
              :disabled="!resource.available"
              @click="showBookingModal = true"
            >
              {{ resource.available ? 'Забронировать' : 'Недоступно' }}
            </base-button>
            
            <!-- Added interactive calendar view -->
            <div class="pt-4 border-t border-border">
              <h4 class="text-sm font-semibold text-foreground mb-3">Занятость</h4>
              <booking-calendar
                v-model="selectedDate"
                :resource-id="resource.id"
              />
            </div>
          </div>
        </base-card>
      </div>
    </div>

    <!-- Added booking modal component -->
    <booking-modal
      :show="showBookingModal"
      :resource="resource"
      @close="showBookingModal = false"
    />
  </div>

  <div v-else class="text-center py-12">
    <p class="text-muted-foreground">Ресурс не найден</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useResourcesStore } from '@/stores/resources'
import BaseCard from '@/components/BaseCard.vue'
import BaseButton from '@/components/BaseButton.vue'
import BookingCalendar from '@/components/BookingCalendar.vue'
import BookingModal from '@/components/BookingModal.vue'

const route = useRoute()
const resourcesStore = useResourcesStore()

const resource = ref(null)
const selectedDate = ref('')
const showBookingModal = ref(false)

const getResourceTypeName = (type) => {
  const types = {
    desk: 'день',
    'meeting-room': 'час',
    equipment: 'час'
  }
  return types[type] || 'день'
}

onMounted(() => {
  resource.value = resourcesStore.getResourceById(route.params.id)
})
</script>
