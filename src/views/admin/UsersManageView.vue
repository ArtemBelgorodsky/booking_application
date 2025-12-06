<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-foreground">Управление пользователями</h1>
      <p class="text-muted-foreground mt-1">Просматривайте информацию о пользователях</p>
    </div>

    <!-- Users Table -->
    <base-card padding="none">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-secondary">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Имя</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Email</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Телефон</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Компания</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Роль</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Бронирований</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="user in users" :key="user.id" class="hover:bg-secondary/50">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {{ getInitials(user.name) }}
                  </div>
                  <div class="font-medium text-foreground">{{ user.name }}</div>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-muted-foreground">
                {{ user.email }}
              </td>
              <td class="px-6 py-4 text-sm text-muted-foreground">
                {{ user.phone || '—' }}
              </td>
              <td class="px-6 py-4 text-sm text-muted-foreground">
                {{ user.company || '—' }}
              </td>
              <td class="px-6 py-4">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                    user.role === 'admin'
                      ? 'bg-primary/10 text-primary'
                      : 'bg-secondary text-secondary-foreground'
                  ]"
                >
                  {{ user.role === 'admin' ? 'Администратор' : 'Пользователь' }}
                </span>
              </td>
              <td class="px-6 py-4 text-sm font-semibold text-primary">
                {{ getUserBookingsCount(user.id) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </base-card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { mockUsers } from '@/data/mockData'
import { useBookingsStore } from '@/stores/bookings'
import BaseCard from '@/components/BaseCard.vue'

const bookingsStore = useBookingsStore()

const users = computed(() => mockUsers)

const getInitials = (name) => {
  if (!name) return '??'
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
}

const getUserBookingsCount = (userId) => {
  return bookingsStore.bookings.filter(b => b.userId === userId).length
}
</script>
