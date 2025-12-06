<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-foreground">Управление бронированиями</h1>
      <p class="text-muted-foreground mt-1">Просматривайте и управляйте всеми бронированиями</p>
    </div>

    <!-- Filters -->
    <base-card padding="md">
      <div class="flex flex-col md:flex-row gap-4">
        <div class="flex-1">
          <label class="block text-sm font-medium text-foreground mb-2">Статус</label>
          <select
            v-model="selectedStatus"
            class="w-full h-11 rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">Все статусы</option>
            <option value="confirmed">Подтверждено</option>
            <option value="cancelled">Отменено</option>
          </select>
        </div>
      </div>
    </base-card>

    <!-- Bookings Table -->
    <base-card padding="none">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-secondary">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Пользователь</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Ресурс</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Дата</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Время</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Цена</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Статус</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Действия</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="booking in filteredBookings" :key="booking.id" class="hover:bg-secondary/50">
              <td class="px-6 py-4">
                <div class="font-medium text-foreground">{{ booking.userName }}</div>
              </td>
              <td class="px-6 py-4">
                <div class="text-sm text-foreground">{{ booking.resourceName }}</div>
              </td>
              <td class="px-6 py-4 text-sm text-muted-foreground">
                {{ formatDate(booking.date) }}
              </td>
              <td class="px-6 py-4 text-sm text-muted-foreground">
                {{ booking.timeStart }} - {{ booking.timeEnd }}
              </td>
              <td class="px-6 py-4 text-sm font-semibold text-primary">
                {{ booking.price }} ₽
              </td>
              <td class="px-6 py-4">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                    getStatusColor(booking.status)
                  ]"
                >
                  {{ getStatusLabel(booking.status) }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <base-button
                    v-if="booking.status === 'confirmed'"
                    variant="ghost"
                    size="sm"
                    @click="cancelBooking(booking.id)"
                    class="text-red-600 hover:text-red-700"
                  >
                    Отменить
                  </base-button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </base-card>

    <div v-if="filteredBookings.length === 0" class="text-center py-12">
      <p class="text-muted-foreground">Бронирования не найдены</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useBookingsStore } from '@/stores/bookings'
import BaseCard from '@/components/BaseCard.vue'
import BaseButton from '@/components/BaseButton.vue'

const bookingsStore = useBookingsStore()

const selectedStatus = ref('all')

const filteredBookings = computed(() => {
  const bookings = bookingsStore.getAllBookings
  if (selectedStatus.value === 'all') return bookings
  return bookings.filter(b => b.status === selectedStatus.value)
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
  if (confirm('Вы уверены, что хотите отменить это бронирование?')) {
    bookingsStore.updateBookingStatus(id, 'cancelled')
  }
}
</script>
