<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 class="text-3xl font-bold text-foreground">Доступные ресурсы</h1>
        <p class="text-muted-foreground mt-1">Выберите и забронируйте нужные вам ресурсы</p>
      </div>
    </div>

    <!-- Filters -->
    <base-card padding="md">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-foreground mb-2">Поиск</label>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Поиск по названию..."
            class="w-full h-11 rounded-lg border border-input bg-background px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            @input="handleSearch"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-foreground mb-2">Тип ресурса</label>
          <select
            v-model="selectedType"
            class="w-full h-11 rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            @change="handleTypeChange"
          >
            <option value="all">Все типы</option>
            <option value="desk">Рабочие места</option>
            <option value="meeting-room">Переговорные</option>
            <option value="equipment">Оборудование</option>
            <option value="library-seat">Места в библиотеке</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-foreground mb-2">Локация</label>
          <select
            v-model="selectedLocation"
            class="w-full h-11 rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            @change="handleLocationChange"
          >
            <option value="all">Все локации</option>
            <option value="Зал А">Зал А</option>
            <option value="Зал Б">Зал Б</option>
            <option value="Зал В">Зал В</option>
            <option value="Библиотека">Библиотека</option>
            <option value="Читальный зал">Читальный зал</option>
          </select>
        </div>
      </div>
    </base-card>

    <!-- Resources Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <base-card
        v-for="resource in resourcesStore.filteredResources"
        :key="resource.id"
        padding="none"
        hover
        @click="goToResource(resource.id)"
      >
        <div class="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
          <img
            :src="resource.image"
            :alt="resource.name"
            class="w-full h-full object-cover"
          />
        </div>
        
        <div class="p-5 space-y-3">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <h3 class="font-semibold text-lg text-foreground">{{ resource.name }}</h3>
              <p class="text-sm text-muted-foreground mt-1">{{ resource.location }}</p>
            </div>
            <span
              :class="[
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                resource.available
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              ]"
            >
              {{ resource.available ? 'Доступно' : 'Занято' }}
            </span>
          </div>

          <p class="text-sm text-muted-foreground line-clamp-2">
            {{ resource.description }}
          </p>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="amenity in resource.amenities.slice(0, 3)"
              :key="amenity"
              class="inline-flex items-center px-2 py-1 rounded-md bg-secondary text-xs text-secondary-foreground"
            >
              {{ amenity }}
            </span>
            <span
              v-if="resource.amenities.length > 3"
              class="inline-flex items-center px-2 py-1 rounded-md bg-secondary text-xs text-secondary-foreground"
            >
              +{{ resource.amenities.length - 3 }}
            </span>
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-border">
            <div class="text-2xl font-bold text-primary">{{ resource.price }} ₽</div>
            <base-button variant="primary" size="sm" @click.stop="goToResource(resource.id)">
              Забронировать
            </base-button>
          </div>
        </div>
      </base-card>
    </div>

    <div
      v-if="resourcesStore.filteredResources.length === 0"
      class="text-center py-12"
    >
      <p class="text-muted-foreground">Ресурсы не найдены. Попробуйте изменить фильтры.</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useResourcesStore } from '@/stores/resources'
import BaseCard from '@/components/BaseCard.vue'
import BaseButton from '@/components/BaseButton.vue'

const router = useRouter()
const resourcesStore = useResourcesStore()

const searchQuery = ref('')
const selectedType = ref('all')
const selectedLocation = ref('all')

const handleSearch = () => {
  resourcesStore.setFilter('search', searchQuery.value)
}

const handleTypeChange = () => {
  resourcesStore.setFilter('type', selectedType.value)
}

const handleLocationChange = () => {
  resourcesStore.setFilter('location', selectedLocation.value)
}

const goToResource = (id) => {
  router.push(`/user/resources/${id}`)
}
</script>
