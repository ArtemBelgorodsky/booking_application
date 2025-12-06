<template>
  <div class="max-w-3xl mx-auto space-y-6">
    <div>
      <h1 class="text-3xl font-bold text-foreground">Профиль</h1>
      <p class="text-muted-foreground mt-1">Управляйте своими личными данными</p>
    </div>

    <base-card padding="lg">
      <form @submit.prevent="handleSave" class="space-y-6">
        <div class="flex items-center gap-6 pb-6 border-b border-border">
          <div class="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
            {{ getInitials(authStore.user?.name) }}
          </div>
          <div>
            <h2 class="text-xl font-semibold text-foreground">{{ authStore.user?.name }}</h2>
            <p class="text-sm text-muted-foreground">{{ authStore.user?.email }}</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <base-input
            id="name"
            v-model="profileForm.name"
            label="Имя"
            placeholder="Введите имя"
            required
          />

          <base-input
            id="email"
            v-model="profileForm.email"
            type="email"
            label="Email"
            placeholder="example@mail.com"
            required
          />

          <base-input
            id="phone"
            v-model="profileForm.phone"
            type="tel"
            label="Телефон"
            placeholder="+7 (999) 123-45-67"
          />

          <base-input
            id="company"
            v-model="profileForm.company"
            label="Компания"
            placeholder="Название компании"
          />
        </div>

        <div v-if="successMessage" class="p-3 rounded-lg bg-green-50 border border-green-200 text-green-600 text-sm">
          {{ successMessage }}
        </div>

        <div class="flex justify-end gap-3">
          <base-button type="button" variant="outline" @click="resetForm">
            Отменить
          </base-button>
          <base-button type="submit" variant="primary">
            Сохранить изменения
          </base-button>
        </div>
      </form>
    </base-card>

    <!-- Statistics -->
    <base-card padding="lg">
      <h3 class="text-lg font-semibold text-foreground mb-4">Статистика</h3>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-4 rounded-lg bg-secondary">
          <div class="text-2xl font-bold text-primary">{{ bookingsStore.getUserBookings.length }}</div>
          <div class="text-sm text-muted-foreground mt-1">Всего бронирований</div>
        </div>

        <div class="p-4 rounded-lg bg-secondary">
          <div class="text-2xl font-bold text-accent">{{ confirmedBookingsCount }}</div>
          <div class="text-sm text-muted-foreground mt-1">Активных</div>
        </div>

        <div class="p-4 rounded-lg bg-secondary">
          <div class="text-2xl font-bold text-foreground">{{ totalSpent }} ₽</div>
          <div class="text-sm text-muted-foreground mt-1">Потрачено</div>
        </div>
      </div>
    </base-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useBookingsStore } from '@/stores/bookings'
import BaseCard from '@/components/BaseCard.vue'
import BaseInput from '@/components/BaseInput.vue'
import BaseButton from '@/components/BaseButton.vue'

const authStore = useAuthStore()
const bookingsStore = useBookingsStore()

const successMessage = ref('')

const profileForm = ref({
  name: '',
  email: '',
  phone: '',
  company: ''
})

const confirmedBookingsCount = computed(() => {
  return bookingsStore.getUserBookings.filter(b => b.status === 'confirmed').length
})

const totalSpent = computed(() => {
  return bookingsStore.getUserBookings
    .filter(b => b.status !== 'cancelled')
    .reduce((sum, b) => sum + b.price, 0)
})

const getInitials = (name) => {
  if (!name) return '??'
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
}

const handleSave = () => {
  // In a real app, this would update via API
  Object.assign(authStore.user, profileForm.value)
  localStorage.setItem('user', JSON.stringify(authStore.user))
  
  successMessage.value = 'Профиль успешно обновлен!'
  setTimeout(() => {
    successMessage.value = ''
  }, 3000)
}

const resetForm = () => {
  if (authStore.user) {
    profileForm.value = { ...authStore.user }
  }
}

onMounted(() => {
  resetForm()
})
</script>
