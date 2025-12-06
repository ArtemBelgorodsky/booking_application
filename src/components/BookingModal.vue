<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    @click.self="close"
  >
    <base-card class="w-full max-w-4xl max-h-[90vh] overflow-y-auto" padding="lg">
      <div class="space-y-6">
        <div class="flex items-start justify-between">
          <div>
            <h2 class="text-2xl font-bold text-foreground">Бронирование ресурса</h2>
            <p class="text-muted-foreground mt-1">{{ resource?.name }}</p>
          </div>
          <button
            @click="close"
            class="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            ✕
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Calendar -->
          <div>
            <h3 class="text-lg font-semibold text-foreground mb-4">Выберите дату</h3>
            <booking-calendar
              v-model="bookingForm.date"
              :resource-id="resource?.id"
            />
          </div>

          <!-- Time Selection -->
          <div class="space-y-6">
            <div>
              <h3 class="text-lg font-semibold text-foreground mb-4">Выберите время</h3>
              
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-foreground mb-2">Время начала</label>
                  <input
                    v-model="bookingForm.timeStart"
                    type="time"
                    required
                    class="w-full h-11 rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium text-foreground mb-2">Время окончания</label>
                  <input
                    v-model="bookingForm.timeEnd"
                    type="time"
                    required
                    class="w-full h-11 rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            </div>

            <!-- Pricing -->
            <div class="p-4 rounded-lg bg-secondary space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-sm text-muted-foreground">Цена за {{ getResourceTypeName }}:</span>
                <span class="text-sm font-semibold text-foreground">{{ resource?.price }} ₽</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-sm text-muted-foreground">Продолжительность:</span>
                <span class="text-sm font-semibold text-foreground">{{ duration }}</span>
              </div>
              <div class="pt-2 border-t border-border flex items-center justify-between">
                <span class="font-medium text-foreground">Итого:</span>
                <span class="text-xl font-bold text-primary">{{ totalPrice }} ₽</span>
              </div>
            </div>

            <!-- Notes -->
            <div>
              <label class="block text-sm font-medium text-foreground mb-2">Комментарий (необязательно)</label>
              <textarea
                v-model="bookingForm.notes"
                rows="3"
                placeholder="Дополнительные пожелания..."
                class="w-full rounded-lg border border-input bg-background px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              ></textarea>
            </div>

            <div v-if="successMessage" class="p-3 rounded-lg bg-green-50 border border-green-200 text-green-600 text-sm">
              {{ successMessage }}
            </div>

            <base-button
              variant="primary"
              size="lg"
              class="w-full"
              :disabled="!isFormValid"
              @click="handleBooking"
            >
              Подтвердить бронирование
            </base-button>
          </div>
        </div>
      </div>
    </base-card>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useBookingsStore } from '@/stores/bookings'
import { useAuthStore } from '@/stores/auth'
import BaseCard from './BaseCard.vue'
import BaseButton from './BaseButton.vue'
import BookingCalendar from './BookingCalendar.vue'

const props = defineProps({
  show: Boolean,
  resource: Object
})

const emit = defineEmits(['close'])

const router = useRouter()
const bookingsStore = useBookingsStore()
const authStore = useAuthStore()

const successMessage = ref('')

const bookingForm = ref({
  date: '',
  timeStart: '09:00',
  timeEnd: '18:00',
  notes: ''
})

const getResourceTypeName = computed(() => {
  if (!props.resource) return ''
  const types = {
    desk: 'день',
    'meeting-room': 'час',
    equipment: 'час'
  }
  return types[props.resource.type] || 'день'
})

const duration = computed(() => {
  if (!bookingForm.value.timeStart || !bookingForm.value.timeEnd) return '—'
  
  const [startH, startM] = bookingForm.value.timeStart.split(':').map(Number)
  const [endH, endM] = bookingForm.value.timeEnd.split(':').map(Number)
  
  const startMinutes = startH * 60 + startM
  const endMinutes = endH * 60 + endM
  const diffMinutes = endMinutes - startMinutes
  
  const hours = Math.floor(diffMinutes / 60)
  const minutes = diffMinutes % 60
  
  if (hours === 0) return `${minutes} мин`
  if (minutes === 0) return `${hours} ч`
  return `${hours} ч ${minutes} мин`
})

const totalPrice = computed(() => {
  if (!props.resource || !bookingForm.value.timeStart || !bookingForm.value.timeEnd) return 0
  
  const [startH, startM] = bookingForm.value.timeStart.split(':').map(Number)
  const [endH, endM] = bookingForm.value.timeEnd.split(':').map(Number)
  
  const startMinutes = startH * 60 + startM
  const endMinutes = endH * 60 + endM
  const diffHours = (endMinutes - startMinutes) / 60
  
  if (props.resource.type === 'desk') {
    return props.resource.price
  }
  
  return Math.round(props.resource.price * diffHours)
})

const isFormValid = computed(() => {
  return bookingForm.value.date && 
         bookingForm.value.timeStart && 
         bookingForm.value.timeEnd &&
         bookingForm.value.timeStart < bookingForm.value.timeEnd
})

const handleBooking = () => {
  if (!authStore.user || !props.resource) return

  const booking = {
    userId: authStore.user.id,
    userName: authStore.user.name,
    resourceId: props.resource.id,
    resourceName: props.resource.name,
    date: bookingForm.value.date,
    timeStart: bookingForm.value.timeStart,
    timeEnd: bookingForm.value.timeEnd,
    price: totalPrice.value,
    notes: bookingForm.value.notes
  }

  bookingsStore.createBooking(booking)
  successMessage.value = 'Бронирование успешно создано!'
  
  setTimeout(() => {
    close()
    router.push('/user/bookings')
  }, 1500)
}

const close = () => {
  emit('close')
  successMessage.value = ''
  bookingForm.value = {
    date: '',
    timeStart: '09:00',
    timeEnd: '18:00',
    notes: ''
  }
}

watch(() => props.show, (newValue) => {
  if (!newValue) {
    successMessage.value = ''
  }
})
</script>
