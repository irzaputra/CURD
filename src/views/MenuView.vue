<script setup>
import {ref,inject} from 'vue';
import FormPost from '../components/Form.vue';
import Swal from 'sweetalert2';
import { useRouter } from 'vue-router';

const router = useRouter();
const addPost = inject ('addPost');
const form = ref({title:'', body:''});
const handleSave = async() => {
    //Notif pertama
    if (!form.value.title || !form.value.body){
        Swal.fire({
            icon: 'error',
            title: 'adoh',
            text: 'Tolong isi semua form baru kirim ya!',
            confirmButtonColor: '#2563eb'
        });
        return;
    }
    // tampil loading ketika proses sinkronisasi
    Swal.fire ({
        title: 'Sedang Sinkronisasi data...',
        text: 'Mohon tunggu sebentar',
        allowOutsideClick: false,
        showConfirmButton: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });



    //Contoh simulasi input dengan API jsonplaceholder 
     setTimeout(() => {
        const newEntry = {
            ...form.value,
            id: Date.now(),
        };
        
        addPost(newEntry);
        //Untuk reset isi form
        form.value = {title: '', body: ''};
    
    //Notif kedua
    Swal.fire({
        title: 'Berhasil!',
        text: 'Postingan anda sudah terinput oleh sistem, boleh kembali ke dashboard',
        icon: 'success',
        confirmButtonColor: '#2563eb',
        confirmButtonText: 'Lihat Hasil',
        buttonsStyling: true,
        showClass:{
            popup: 'animate__animated animate__fadeInDown'
        }
    }).then((result) => {
        // Jika user klik tombol 'Lihat Hasil'
        if (result.isConfirmed) {
            router.push('/'); 
        }
    });
}, 1500);
};
</script>
<template>
  <div class="max-w-2xl mx-auto" data-aos="fade-right">
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">Tambah Konten Baru</h1>
      <p class="text-gray-500">Gunakan form di bawah untuk mengirim data ke Dashboard.</p>
    </div>
    <div data-aos="zoom-in" data-aos-delay="300">
        <FormPost 
        v-model="form" 
        :startEdit="false" 
        @submit="handleSave" 
    />
    </div>
  </div>
</template>