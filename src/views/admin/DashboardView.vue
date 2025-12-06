<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-foreground">Панель управления</h1>
      <p class="text-muted-foreground mt-1">Обзор основных показателей платформы</p>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <base-card padding="md">
        <div class="space-y-2">
          <div class="text-sm text-muted-foreground">Всего ресурсов</div>
          <div class="text-3xl font-bold text-primary">{{ resourcesStore.resources.length }}</div>
          <div class="text-xs text-muted-foreground">
            Доступно: {{ availableResources }}
          </div>
        </div>
      </base-card>

      <base-card padding="md">
        <div class="space-y-2">
          <div class="text-sm text-muted-foreground">Активных бронирований</div>
          <div class="text-3xl font-bold text-accent">{{ activeBookings }}</div>
          <div class="text-xs text-muted-foreground">
            Всего: {{ bookingsStore.bookings.length }}
          </div>
        </div>
      </base-card>

      <base-card padding="md">
        <div class="space-y-2">
          <div class="text-sm text-muted-foreground">Пользователей</div>
          <div class="text-3xl font-bold text-foreground">{{ mockUsers.length }}</div>
          <div class="text-xs text-muted-foreground">
            Активных: {{ mockUsers.length }}
          </div>
        </div>
      </base-card>

      <base-card padding="md">
        <div class="space-y-2">
          <div class="text-sm text-muted-foreground">Доход за месяц</div>
          <div class="text-3xl font-bold text-primary">{{ totalRevenue }} ₽</div>
          <div class="text-xs text-green-600">
            +12% к прошлому месяцу
          </div>
        </div>
      </base-card>
    </div>

    <!-- Recent Bookings -->
    <base-card padding="lg">
      <h2 class="text-xl font-semibold text-foreground mb-4">Последние бронирования</h2>
      
      <div class="space-y-3">
        <div
          v-for="booking in recentBookings"
          :key="booking.id"
          class="flex items-center justify-between p-4 rounded-lg bg-secondary"
        >
          <div class="flex-1">
            <div class="font-medium text-foreground">{{ booking.resourceName }}</div>
            <div class="text-sm text-muted-foreground mt-1">
              {{ booking.userName }} • {{ formatDate(booking.date) }} • {{ booking.timeStart }} - {{ booking.timeEnd }}
            </div>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-sm font-semibold text-primary">{{ booking.price }} ₽</span>
            <span
              :class="[
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                booking.status === 'confirmed'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              ]"
            >
              {{ booking.status === 'confirmed' ? 'Подтверждено' : 'Отменено' }}
            </span>
          </div>
        </div>
      </div>
    </base-card>

    <!-- Resource Usage -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <base-card padding="lg">
        <h2 class="text-xl font-semibold text-foreground mb-4">Популярные ресурсы</h2>
        
        <div class="space-y-3">
          <div
            v-for="(item, index) in popularResources"
            :key="item.id"
            class="flex items-center gap-4"
          >
            <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground text-sm font-bold">
              {{ index + 1 }}
            </div>
            <div class="flex-1">
              <div class="font-medium text-foreground">{{ item.name }}</div>
              <div class="text-sm text-muted-foreground">{{ item.location }}</div>
            </div>
            <div class="text-sm font-semibold text-primary">{{ item.bookings }} броней</div>
          </div>
        </div>
      </base-card>

      <base-card padding="lg">
        <h2 class="text-xl font-semibold text-foreground mb-4">Статистика по типам</h2>
        
        <div class="space-y-4">
          <div v-for="type in resourceTypes" :key="type.type" class="space-y-2">
            <div class="flex items-center justify-between text-sm">
              <span class="text-foreground font-medium">{{ type.label }}</span>
              <span class="text-muted-foreground">{{ type.count }} шт.</span>
            </div>
            <div class="w-full bg-secondary rounded-full h-2">
              <div
                class="bg-primary h-2 rounded-full transition-all"
                :style="{ width: `${(type.count / resourcesStore.resources.length) * 100}%` }"
              ></div>
            </div>
          </div>
        </div>
      </base-card>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useResourcesStore } from '@/stores/resources'
import { useBookingsStore } from '@/stores/bookings'
import { mockUsers } from '@/data/mockData'
import BaseCard from '@/components/BaseCard.vue'

const resourcesStore = useResourcesStore()
const bookingsStore = useBookingsStore()

const availableResources = computed(() => {
  return resourcesStore.resources.filter(r => r.available).length
})

const activeBookings = computed(() => {
  return bookingsStore.bookings.filter(b => b.status === 'confirmed').length
})

const totalRevenue = computed(() => {
  return bookingsStore.bookings
    .filter(b => b.status !== 'cancelled')
    .reduce((sum, b) => sum + b.price, 0)
})

const recentBookings = computed(() => {
  return bookingsStore.getAllBookings.slice(0, 5)
})

const popularResources = computed(() => {
  const bookingCounts = {}
  bookingsStore.bookings.forEach(b => {
    bookingCounts[b.resourceId] = (bookingCounts[b.resourceId] || 0) + 1
  })

  return resourcesStore.resources
    .map(r => ({
      ...r,
      bookings: bookingCounts[r.id] || 0
    }))
    .sort((a, b) => b.bookings - a.bookings)
    .slice(0, 5)
})

const resourceTypes = computed(() => {
  const types = {
    'desk': { label: 'Рабочие места', count: 0 },
    'meeting-room': { label: 'Переговорные', count: 0 },
    'equipment': { label: 'Оборудование', count: 0 }
  }

  resourcesStore.resources.forEach(r => {
    if (types[r.type]) {
      types[r.type].count++
    }
  })

  return Object.entries(types).map(([type, data]) => ({
    type,
    ...data
  }))
})

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short'
  })
}
</script>
