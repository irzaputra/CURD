<script setup>
import { inject } from 'vue';

// Inisialisasi variable atau state
const posts = inject ('posts');
const loading = inject ('loading');
</script>

<template>
  <div class="space-y-8" data-aos="fade-up">
    <div class="text-center" data-aos="zoom-in" data-aos-delay="200">
        <h1 class="text-3xl font-extrabold text-gray-900 dark:text-white">Dashboard Konten</h1>
        <p class="text-gray-500 dark:text-gray-400">Daftar seluruh postingan yang telah masuk.</p>
    </div>
    <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden" data-aos="fade-up">
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead class="bg-gray-50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-400 text-sm uppercase font-semibold border-b border-gray-100 dark:border-gray-800">
            <tr>
              <th class="px-6 py-4 w-4/5">Postingan</th>
              <th class="px-6 py-4 text-right w-1/5">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
            <tr v-if="loading">
              <td colspan="2" class="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">Memuat data...</td>
            </tr>
            <tr v-for="post in posts" :key="post.id" class=" hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-colors">
              <td class="px-6 py-4">
                <h3 class ="font-bold text-gray-900 dark:text-white ,b-1">{{ post.title }}</h3>
                <p class="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{{ post.body }}</p>
              </td>
              <td class="px-6 py-4 text-right">
                <span class="px-3 p-1 bg-green-100 text-green-600 rounded-full text-xs font-bold">Berhasil</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
  </template>