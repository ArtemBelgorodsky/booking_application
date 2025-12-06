import { defineStore } from "pinia"
import { ref, computed } from "vue"
import { useAuthStore } from "./auth"
import { mockBookings } from "@/data/mockData"

export const useBookingsStore = defineStore("bookings", () => {
  const bookings = ref([...mockBookings])

  const getUserBookings = computed(() => {
    const authStore = useAuthStore()
    if (!authStore.user) return []

    return bookings.value
      .filter((b) => b.userId === authStore.user.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  })

  const getAllBookings = computed(() => {
    return bookings.value.sort((a, b) => new Date(b.date) - new Date(a.date))
  })

  const upcomingBookings = computed(() => {
    const now = new Date()
    return bookings.value.filter((b) => {
      const bookingDate = new Date(b.date)
      return bookingDate >= now && b.status !== "cancelled"
    })
  })

  const createBooking = (bookingData) => {
    const newBooking = {
      id: Date.now().toString(),
      ...bookingData,
      createdAt: new Date().toISOString(),
      status: "confirmed",
    }
    bookings.value.push(newBooking)
    return newBooking
  }

  const cancelBooking = (id) => {
    const booking = bookings.value.find((b) => b.id === id)
    if (booking) {
      booking.status = "cancelled"
    }
  }

  const updateBookingStatus = (id, status) => {
    const booking = bookings.value.find((b) => b.id === id)
    if (booking) {
      booking.status = status
    }
  }

  return {
    bookings,
    getUserBookings,
    getAllBookings,
    upcomingBookings,
    createBooking,
    cancelBooking,
    updateBookingStatus,
  }
})
