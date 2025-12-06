<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold text-foreground">Управление ресурсами</h1>
        <p class="text-muted-foreground mt-1">Добавляйте и редактируйте доступные ресурсы</p>
      </div>
      <base-button variant="primary" @click="showAddModal = true">
        + Добавить ресурс
      </base-button>
    </div>

    <!-- Resources Table -->
    <base-card padding="none">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-secondary">
            <tr>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Название</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Тип</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Локация</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Цена</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Статус</th>
              <th class="px-6 py-4 text-left text-sm font-semibold text-foreground">Действия</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-border">
            <tr v-for="resource in resourcesStore.resources" :key="resource.id" class="hover:bg-secondary/50">
              <td class="px-6 py-4">
                <div class="font-medium text-foreground">{{ resource.name }}</div>
              </td>
              <td class="px-6 py-4 text-sm text-muted-foreground">
                {{ getTypeName(resource.type) }}
              </td>
              <td class="px-6 py-4 text-sm text-muted-foreground">
                {{ resource.location }}
              </td>
              <td class="px-6 py-4 text-sm font-semibold text-primary">
                {{ resource.price }} ₽
              </td>
              <td class="px-6 py-4">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                    resource.available
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  ]"
                >
                  {{ resource.available ? 'Доступен' : 'Занят' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <base-button
                    variant="ghost"
                    size="sm"
                    @click="editResource(resource)"
                  >
                    Редактировать
                  </base-button>
                  <base-button
                    variant="ghost"
                    size="sm"
                    @click="deleteResourceConfirm(resource.id)"
                    class="text-red-600 hover:text-red-700"
                  >
                    Удалить
                  </base-button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </base-card>

    <!-- Add/Edit Modal -->
    <div
      v-if="showAddModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      @click.self="closeModal"
    >
      <base-card class="w-full max-w-2xl max-h-[90vh] overflow-y-auto" padding="lg">
        <div class="space-y-6">
          <h2 class="text-2xl font-bold text-foreground">
            {{ editingResource ? 'Редактировать ресурс' : 'Добавить ресурс' }}
          </h2>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <base-input
              v-model="resourceForm.name"
              label="Название"
              placeholder="Название ресурса"
              required
            />

            <div>
              <label class="block text-sm font-medium text-foreground mb-2">Тип ресурса</label>
              <select
                v-model="resourceForm.type"
                required
                class="w-full h-11 rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="desk">Рабочее место</option>
                <option value="meeting-room">Переговорная</option>
                <option value="equipment">Оборудование</option>
                <option value="library-seat">Место в библиотеке</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-foreground mb-2">Локация</label>
              <select
                v-model="resourceForm.location"
                required
                class="w-full h-11 rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="Зал А">Зал А</option>
                <option value="Зал Б">Зал Б</option>
                <option value="Зал В">Зал В</option>
                <option value="Библиотека">Библиотека</option>
                <option value="Читальный зал">Читальный зал</option>
              </select>
            </div>

            <base-input
              v-model="resourceForm.description"
              label="Описание"
              placeholder="Описание ресурса"
              required
            />

            <base-input
              v-model.number="resourceForm.price"
              type="number"
              label="Цена (₽)"
              placeholder="1000"
              required
            />

            <div v-if="resourceForm.type === 'meeting-room'">
              <base-input
                v-model.number="resourceForm.capacity"
                type="number"
                label="Вместимость (человек)"
                placeholder="8"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-foreground mb-2">Удобства</label>
              <input
                v-model="amenitiesInput"
                type="text"
                placeholder="Введите удобства через запятую"
                class="w-full h-11 rounded-lg border border-input bg-background px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <p class="text-xs text-muted-foreground mt-1">Например: Wi-Fi, Розетки, Кондиционер</p>
            </div>

            <div class="flex justify-end gap-3 pt-4">
              <base-button type="button" variant="outline" @click="closeModal">
                Отмена
              </base-button>
              <base-button type="submit" variant="primary">
                {{ editingResource ? 'Сохранить' : 'Добавить' }}
              </base-button>
            </div>
          </form>
        </div>
      </base-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useResourcesStore } from '@/stores/resources'
import BaseCard from '@/components/BaseCard.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseInput from '@/components/BaseInput.vue'

const resourcesStore = useResourcesStore()

const showAddModal = ref(false)
const editingResource = ref(null)

const resourceForm = ref({
  name: '',
  type: 'desk',
  location: 'Зал А',
  description: '',
  price: 0,
  capacity: null,
  amenities: []
})

const amenitiesInput = ref('')

const getTypeName = (type) => {
  const types = {
    desk: 'Рабочее место',
    'meeting-room': 'Переговорная',
    equipment: 'Оборудование',
    'library-seat': 'Место в библиотеке'
  }
  return types[type] || type
}

const editResource = (resource) => {
  editingResource.value = resource
  resourceForm.value = { ...resource }
  amenitiesInput.value = resource.amenities.join(', ')
  showAddModal.value = true
}

const closeModal = () => {
  showAddModal.value = false
  editingResource.value = null
  resourceForm.value = {
    name: '',
    type: 'desk',
    location: 'Зал А',
    description: '',
    price: 0,
    capacity: null,
    amenities: []
  }
  amenitiesInput.value = ''
}

const handleSubmit = () => {
  const amenities = amenitiesInput.value.split(',').map(a => a.trim()).filter(Boolean)
  const data = {
    ...resourceForm.value,
    amenities,
    image: '/placeholder.svg?height=300&width=400'
  }

  if (editingResource.value) {
    resourcesStore.updateResource(editingResource.value.id, data)
  } else {
    resourcesStore.addResource(data)
  }

  closeModal()
}

const deleteResourceConfirm = (id) => {
  if (confirm('Вы уверены, что хотите удалить этот ресурс?')) {
    resourcesStore.deleteResource(id)
  }
}
</script>
