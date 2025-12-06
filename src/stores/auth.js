import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { mockUsers } from '@/data/mockData';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);
  const token = ref(localStorage.getItem('token') || null);
  const users = ref([...mockUsers]);

  const isAuthenticated = computed(() => !!token.value && !!user.value);

  const login = (email, password) => {
    const foundUser = users.value.find(
      (u) => u.email === email && u.password === password
    );

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      user.value = userWithoutPassword;
      token.value = `mock-token-${Date.now()}`;
      localStorage.setItem('token', token.value);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    }

    return { success: false, error: 'Неверный email или пароль' };
  };

  const register = (userData) => {
    const existingUser = users.value.find((u) => u.email === userData.email);

    if (existingUser) {
      return {
        success: false,
        error: 'Пользователь с таким email уже существует',
      };
    }

    const newUser = {
      id: Date.now().toString(),
      ...userData,
      role: 'user',
    };

    users.value.push(newUser);

    const { password: _, ...userWithoutPassword } = newUser;
    user.value = userWithoutPassword;
    token.value = `mock-token-${Date.now()}`;
    localStorage.setItem('token', token.value);
    localStorage.setItem('user', JSON.stringify(userWithoutPassword));

    return { success: true, user: userWithoutPassword };
  };

  const logout = () => {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const initAuth = () => {
    const savedUser = localStorage.getItem('user');
    if (savedUser && token.value) {
      user.value = JSON.parse(savedUser);
    }
  };

  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    logout,
    initAuth,
  };
});
