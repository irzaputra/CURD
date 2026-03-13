<script setup>
import { ref, onMounted, provide, watch } from 'vue';
import { useRoute } from 'vue-router';
import AOS from 'aos';
import 'aos/dist/aos.css';
import axios from 'axios';
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';

// State Utama
const Darkmode = ref(localStorage.getItem('theme') === 'dark');
const isMenuOpen = ref(false);
const route = useRoute();
const posts = ref([]);
const loading = ref(false);

// Fungsi Toggle Dark Mode
const toggleDark = () => {
  Darkmode.value = !Darkmode.value;
  console.log("Toggle diklik! Status Darkmode sekarang:", Darkmode.value);

  if (Darkmode.value) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
};
// Watcher untuk Reaktivitas Class HTML
// Kita satukan logika manipulasi DOM di sini agar onMounted lebih bersih
watch(Darkmode, (isDark) => {
  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}, { immediate: true }); // immediate: true menjalankan fungsi ini saat aplikasi pertama load

// Watcher untuk Route (Tutup menu & Refresh AOS)
watch(route, () => {
  isMenuOpen.value = false;
  setTimeout(() => {
    if (AOS) AOS.refresh();
  }, 100);
});

// Watcher untuk Auto-Save Posts ke LocalStorage
watch(posts, (newVal) => {
  localStorage.setItem('my_posts', JSON.stringify(newVal));
}, { deep: true });

const fetchPosts = async () => {
  loading.value = true;
  try {
    const localData = localStorage.getItem('my_posts');
    if (localData) {
      posts.value = JSON.parse(localData);
    } else {
      const res = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=5');
      posts.value = res.data;
      localStorage.setItem('my_posts', JSON.stringify(res.data));
    }
  } catch (error) {
    console.error("Gagal mengambil data:", error);
  } finally {
    loading.value = false;
  }
};

const addPost = (newPost) => {
  posts.value.unshift(newPost);
};

onMounted(() => {
  // AOS Initialization
  AOS.init({
    duration: 1000,
    once: false,
    mirror: true,
  });
  fetchPosts();
});

// Dependency Injection
provide('posts', posts);
provide('loading', loading);
provide('addPost', addPost);
provide('isMenuOpen', isMenuOpen);
provide('Darkmode', Darkmode);
provide('toggleDark', toggleDark);
</script>

<template>
  <div div class="min-h-screen bg-gray-50 dark:bg-[#020617] transition-colors duration-500">
    <Navbar />
    <main class="grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-5xl">
      <router-view />
    </main>
    <Footer />
  </div>
</template>