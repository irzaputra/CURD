<script setup>
import { inject } from 'vue';
const Darkmode = inject('Darkmode');
const toggleDark = inject('toggleDark');
const isMenuOpen = inject('isMenuOpen');
</script>

<template>
  <nav class="bg-white/80 dark:bg-gray-950/80 backdrop-blur-md z-50 flex justify-between items-center px-4 md:px-8 py-4 sticky top-0 border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
    
    <router-link to="/" class="flex items-center gap-2 hover:opacity-80 transition-opacity">
      <div class="bg-linear-to-br from-blue-600 to-indigo-700 p-2 rounded-xl shadow-lg shadow-blue-200">
        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      <span class="font-extrabold text-xl tracking-tight text-gray-900 dark:text-white">
        CRUD<span class="text-blue-600">Test System</span>
      </span>
    </router-link>

    <div class="hidden md:flex items-center gap-6">
      <router-link to="/" class="pb-1 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 font-semibold text-gray-600" active-class="text-blue-600 border-b-2 border-blue-600 dark:text-blue-400 dark:border-blue-400">Dashboard</router-link>
      <router-link to="/menu" class="pb-1 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 font-semibold text-gray-600" active-class="text-blue-600 border-b-2 border-blue-600 dark:text-blue-400 dark:border-blue-400">Menu</router-link>
      <router-link to="/setting" class="pb-1 transition-colors hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 font-semibold text-gray-600" active-class="text-blue-600 border-b-2 border-blue-600 dark:text-blue-400 dark:border-blue-400">Setting</router-link>
    </div>
    
    <div class="flex items-center gap-2">
      <button 
        @click="toggleDark" 
        class="hidden md:flex p-2.5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-yellow-400 transition-all hover:scale-105"
      >
        <svg v-if="!Darkmode" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
        </svg>
        <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"></path>
        </svg>
      </button>

      <button class="flex items-center gap-2 px-3 py-2 bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors border border-gray-200 dark:border-gray-700">
        <div class="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
          IZ
        </div>
        <span class="text-sm font-bold text-gray-700 dark:text-gray-200 hidden sm:inline">Admin Irza</span>
        <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" /></svg>
      </button>

      <button
        @click="isMenuOpen = !isMenuOpen"
        class="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <div
      v-if="isMenuOpen"
      class="md:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 shadow-xl p-4 space-y-2 animate__animated animate__fadeInDown"
    >
      <router-link to="/" @click="isMenuOpen = false" class="block p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-900 hover:text-blue-600 dark:hover:text-blue-400 font-bold text-gray-600 dark:text-gray-300">Dashboard</router-link>
      <router-link to="/menu" @click="isMenuOpen = false" class="block p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-900 hover:text-blue-600 dark:hover:text-blue-400 font-bold text-gray-600 dark:text-gray-300">Menu</router-link>
      <router-link to="/setting" @click="isMenuOpen = false" class="block p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-900 hover:text-blue-600 dark:hover:text-blue-400 font-bold text-gray-600 dark:text-gray-300">Setting</router-link>
      
      <div class="pt-2 mt-2 border-t border-gray-100 dark:border-gray-800">
        <button 
          @click="toggleDark" 
          class=" hidden md:flex w-full items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-300 font-bold transition-all"
        >
          <span>Mode {{ Darkmode ? 'Terang' : 'Gelap' }}</span>
          <svg v-if="!Darkmode" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
          </svg>
          <svg v-else class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"></path>
          </svg>
        </button>
      </div>
    </div>
  </nav>
</template>
