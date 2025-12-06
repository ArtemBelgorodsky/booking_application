import { defineStore } from "pinia"
import { ref, computed } from "vue"
import { mockUsers } from "@/data/mockData"

export const useUsersStore = defineStore("users", () => {
  const users = ref([...mockUsers])

  const getUserById = (id) => {
    return users.value.find((u) => u.id === id)
  }

  const updateUser = (id, updates) => {
    const index = users.value.findIndex((u) => u.id === id)
    if (index !== -1) {
      users.value[index] = { ...users.value[index], ...updates }
    }
  }

  const allUsers = computed(() => users.value)
  const activeUsers = computed(() => users.value.filter((u) => u.role === "user"))

  return {
    users,
    allUsers,
    activeUsers,
    getUserById,
    updateUser,
  }
})
