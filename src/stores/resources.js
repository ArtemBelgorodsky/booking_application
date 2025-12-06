import { defineStore } from "pinia"
import { ref, computed } from "vue"
import { mockResources } from "@/data/mockData"

export const useResourcesStore = defineStore("resources", () => {
  const resources = ref([...mockResources])
  const filters = ref({
    type: "all",
    location: "all",
    search: "",
  })

  const filteredResources = computed(() => {
    return resources.value.filter((resource) => {
      const matchesType = filters.value.type === "all" || resource.type === filters.value.type
      const matchesLocation = filters.value.location === "all" || resource.location === filters.value.location
      const matchesSearch =
        !filters.value.search ||
        resource.name.toLowerCase().includes(filters.value.search.toLowerCase()) ||
        resource.description.toLowerCase().includes(filters.value.search.toLowerCase())

      return matchesType && matchesLocation && matchesSearch
    })
  })

  const getResourceById = (id) => {
    return resources.value.find((r) => r.id === id)
  }

  const addResource = (resource) => {
    const newResource = {
      ...resource,
      id: Date.now().toString(),
      available: true,
    }
    resources.value.push(newResource)
  }

  const updateResource = (id, updates) => {
    const index = resources.value.findIndex((r) => r.id === id)
    if (index !== -1) {
      resources.value[index] = { ...resources.value[index], ...updates }
    }
  }

  const deleteResource = (id) => {
    resources.value = resources.value.filter((r) => r.id !== id)
  }

  const setFilter = (key, value) => {
    filters.value[key] = value
  }

  return {
    resources,
    filters,
    filteredResources,
    getResourceById,
    addResource,
    updateResource,
    deleteResource,
    setFilter,
  }
})
