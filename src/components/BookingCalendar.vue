<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <button
        @click="previousMonth"
        class="p-2 hover:bg-secondary rounded-lg transition-colors"
      >
        ←
      </button>
      
      <h3 class="text-lg font-semibold text-foreground">
        {{ currentMonthName }} {{ currentYear }}
      </h3>
      
      <button
        @click="nextMonth"
        class="p-2 hover:bg-secondary rounded-lg transition-colors"
      >
        →
      </button>
    </div>

    <div class="grid grid-cols-7 gap-2">
      <div
        v-for="day in weekDays"
        :key="day"
        class="text-center text-sm font-medium text-muted-foreground py-2"
      >
        {{ day }}
      </div>

      <div
        v-for="(day, index) in calendarDays"
        :key="index"
        @click="day.isCurrentMonth && selectDate(day.date)"
        :class="[
          'aspect-square flex items-center justify-center rounded-lg text-sm transition-colors',
          day.isCurrentMonth
            ? 'cursor-pointer hover:bg-secondary'
            : 'text-muted-foreground/30',
          isSelectedDate(day.date)
            ? 'bg-primary text-primary-foreground font-semibold'
            : '',
          isToday(day.date)
            ? 'border-2 border-primary'
            : '',
          hasBooking(day.date)
            ? 'bg-accent/20'
            : ''
        ]"
      >
        {{ day.day }}
      </div>
    </div>

    <div v-if="selectedDate" class="pt-4 border-t border-border">
      <p class="text-sm text-muted-foreground mb-2">
        Выбранная дата: <span class="font-medium text-foreground">{{ formatSelectedDate }}</span>
      </p>
      
      <div v-if="bookingsForSelectedDate.length > 0" class="space-y-2">
        <p class="text-sm font-medium text-foreground">Бронирования на этот день:</p>
        <div
          v-for="booking in bookingsForSelectedDate"
          :key="booking.id"
          class="p-3 rounded-lg bg-secondary text-sm"
        >
          <div class="font-medium text-foreground">{{ booking.resourceName }}</div>
          <div class="text-muted-foreground">{{ booking.timeStart }} - {{ booking.timeEnd }}</div>
        </div>
      </div>
      <p v-else class="text-sm text-muted-foreground">
        Нет бронирований на эту дату
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useBookingsStore } from '@/stores/bookings'

const bookingsStore = useBookingsStore()

const props = defineProps({
  modelValue: String,
  resourceId: String
})

const emit = defineEmits(['update:modelValue'])

const currentDate = ref(new Date())
const selectedDate = ref(props.modelValue ? new Date(props.modelValue) : null)

const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

const currentMonthName = computed(() => {
  return currentDate.value.toLocaleDateString('ru-RU', { month: 'long' })
})

const currentYear = computed(() => {
  return currentDate.value.getFullYear()
})

const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  
  const firstDayOfWeek = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1
  const daysInMonth = lastDay.getDate()
  
  const days = []
  
  // Previous month days
  const prevMonthLastDay = new Date(year, month, 0).getDate()
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    days.push({
      day: prevMonthLastDay - i,
      date: new Date(year, month - 1, prevMonthLastDay - i),
      isCurrentMonth: false
    })
  }
  
  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      day: i,
      date: new Date(year, month, i),
      isCurrentMonth: true
    })
  }
  
  // Next month days
  const remainingDays = 42 - days.length
  for (let i = 1; i <= remainingDays; i++) {
    days.push({
      day: i,
      date: new Date(year, month + 1, i),
      isCurrentMonth: false
    })
  }
  
  return days
})

const bookingsForSelectedDate = computed(() => {
  if (!selectedDate.value) return []

  const year = selectedDate.value.getFullYear()
  const month = String(selectedDate.value.getMonth() + 1).padStart(2, '0')
  const day = String(selectedDate.value.getDate()).padStart(2, '0')
  const dateStr = `${year}-${month}-${day}`

  return bookingsStore.bookings.filter(b => {
    if (props.resourceId && b.resourceId !== props.resourceId) {
      return false
    }
    return b.date === dateStr && b.status !== 'cancelled'
  })
})

const formatSelectedDate = computed(() => {
  if (!selectedDate.value) return ''
  return selectedDate.value.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
})

const isToday = (date) => {
  const today = new Date()
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}

const isSelectedDate = (date) => {
  if (!selectedDate.value) return false
  return (
    date.getDate() === selectedDate.value.getDate() &&
    date.getMonth() === selectedDate.value.getMonth() &&
    date.getFullYear() === selectedDate.value.getFullYear()
  )
}

const hasBooking = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const dateStr = `${year}-${month}-${day}`
  return bookingsStore.bookings.some(b => {
    if (props.resourceId && b.resourceId !== props.resourceId) {
      return false
    }
    return b.date === dateStr && b.status !== 'cancelled'
  })
}

const selectDate = (date) => {
  selectedDate.value = date
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  emit('update:modelValue', `${year}-${month}-${day}`)
}

const previousMonth = () => {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() - 1,
    1
  )
}

const nextMonth = () => {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() + 1,
    1
  )
}

watch(() => props.modelValue, (newValue) => {
  if (newValue) {
    selectedDate.value = new Date(newValue)
  }
})
</script>
