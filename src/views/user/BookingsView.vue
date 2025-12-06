<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-foreground">Мои бронирования</h1>
      <p class="text-muted-foreground mt-1">Управляйте своими бронированиями</p>
    </div>

    <!-- Tabs -->
    <div class="flex gap-2 border-b border-border">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        @click="activeTab = tab.value"
        :class="[
          'px-4 py-2 text-sm font-medium border-b-2 transition-colors',
          activeTab === tab.value
            ? 'border-primary text-primary'
            : 'border-transparent text-muted-foreground hover:text-foreground'
        ]"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Bookings List -->
    <div class="space-y-4">
      <base-card
        v-for="booking in filteredBookings"
        :key="booking.id"
        padding="md"
      >
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div class="flex-1 space-y-2">
            <div class="flex items-center gap-3">
              <h3 class="text-lg font-semibold text-foreground">{{ booking.resourceName }}</h3>
              <span
                :class="[
                  'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                  getStatusColor(booking.status)
                ]"
              >
                {{ getStatusLabel(booking.status) }}
              </span>
            </div>

            <div class="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div class="flex items-center gap-2">
                <span class="font-medium">Дата:</span>
                <span>{{ formatDate(booking.date) }}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="font-medium">Время:</span>
                <span>{{ booking.timeStart }} - {{ booking.timeEnd }}</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="font-medium">Стоимость:</span>
                <span class="text-primary font-semibold">{{ booking.price }} ₽</span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <base-button
              v-if="booking.status === 'confirmed'"
              variant="outline"
              size="sm"
              @click="cancelBooking(booking.id)"
            >
              Отменить
            </base-button>
          </div>
        </div>
      </base-card>

      <div
        v-if="filteredBookings.length === 0"
        class="text-center py-12"
      >
        <p class="text-muted-foreground">У вас пока нет бронирований</p>
        <base-button variant="primary" class="mt-4" @click="$router.push('/user/resources')">
          Забронировать ресурс
        </base-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useBookingsStore } from '@/stores/bookings'
import BaseCard from '@/components/BaseCard.vue'
import BaseButton from '@/components/BaseButton.vue'

const bookingsStore = useBookingsStore()

const activeTab = ref('all')

const tabs = [
  { label: 'Все', value: 'all' },
  { label: 'Активные', value: 'confirmed' },
  { label: 'Отмененные', value: 'cancelled' }
]

const filteredBookings = computed(() => {
  const bookings = bookingsStore.getUserBookings
  if (activeTab.value === 'all') return bookings
  return bookings.filter(b => b.status === activeTab.value)
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

const getStatusLabel = (status) => {
  const labels = {
    confirmed: 'Подтверждено',
    cancelled: 'Отменено',
    completed: 'Завершено'
  }
  return labels[status] || status
}

const getStatusColor = (status) => {
  const colors = {
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    completed: 'bg-gray-100 text-gray-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

const cancelBooking = (id) => {
  if (confirm('Вы уверены, что хотите отменить бронирование?')) {
    bookingsStore.cancelBooking(id)
  }
}
</script>
