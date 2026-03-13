<script setup>
import {ref,inject} from 'vue';
import FormPost from '../components/Form.vue';
import Swal from 'sweetalert2';

//Ambil data dan fungsi dari App.vue
const posts = inject ('posts');
const editPost = ref(false);
const form = ref ({title:'', body:''});
const ID = ref(null);

const startEdit = (post) => {
    editPost.value = true;
    ID.value = post.id;
    form.value = {...post};
    window.scrollTo({top: 0, behavior: 'smooth'});
};
const Save = () => {
    // nyari index data yang mau diedit
    const index = posts.value.findIndex(p => p.id === ID.value);
    if (index !== -1){
        Swal.fire ({
            title: 'Tunggu sebentar,Memperbarui Data...',
            didOpen: () => {Swal.showLoading()}
        });

        setTimeout(() => {
            //ini update data di app.vue
            posts.value[index]= {...form.value, id:ID.value};
            editPost.value = false;
            form.value = {title:'', body:''};
            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Data berhasil diperbarui dan bisa cek kembali di dashboard.',
                confirmButtonColor: '#2563eb'
            });
        }, 1000);
    }
};

const Deletepost = (id) => {
    Swal.fire ({
        title: 'Yakin dihapus?',
        text: 'Data yang dihapus tidak akan bisa kembali',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Ya, Hapus!',
        cancelButtonText: 'Batal deh',
    }). then ((result)=>{
        if (result.isConfirmed){
            //kita filter data dari global
            const index = posts.value.findIndex(p => p.id === id);
            if (index !== -1){
                posts.value.splice(index,1);
                Swal.fire ({
                    title: 'Terhapus!',
                    text: 'Postingan telah dihapus',
                    icon: 'success',
                    confirmButtonColor: '#2563eb'
                });
            } else {
                //kalau gagal
                Swal.fire({
                    title: 'Gagal',
                    text: 'Data tidak ditemukan atau sudah terhapus',
                    icon: 'error'
                });
            }
        }
    });
    };
</script>

<template>
    <div class="space-y-8" data-aos="fade-left">
        <div class="text-center" data-aos="fade-down">
            <h1 class="text-3xl font-bold text-gray-900">Settings</h1>
            <p class="text-gray-500 mt-2">Edit atau hapus postingan yang tidak pantas</p>
        </div>
        <div v-if="editPost" class="max-w-2xl mx-auto animate__animated animate__fadeIn">
            <FormPost
                v-model="form"
                :editPost ="true"
                @submit = "Save"
                @cancel="editPost = false; form = {title:'', body: ''}"
            />
        </div>
        <div class="bg-white rounedd-xl shadow-sm border border-gray-200 overflow-hidden" data-aos="fade-left">
            <table class="w-full text-left">
                <thead class="bg-gray-50 text-gray-600 text-sm uppercase font-semibold border-b">
                    <tr>
                        <th class="px-6 py-4">Konten</th>
                        <th class="px-6 py-4 text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                    <tr v-for="post in posts" :key="post.id" class="hover:bg-gray-50">
                        <td class="px-6 py-4">
                            <div class="font-bold text-gray-900">{{ post.title }}</div>
                            <div class="font-xs text-gray-400">{{ post.id }}</div>
                        </td>
                        <td class="px-6 py-4 text-right">
                            <div class="flex justify-end gap-2">
                                <button @click="startEdit(post)" class="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg font-bold hover:bg-blue-100 transition">Edit</button>
                                <button @click="Deletepost(post.id)" class="px-3 py-1 bg-red-50 text-red-600 rounded-lg font-bold hover:bg-red-100 transition">Delete</button>
                            </div>
                        </td>
                    </tr>
                    <tr v-if="posts.length === 0">
                        <td colspan="2" class="p-10 text-center text-gray-400">Belum terlihat ada data untuk di atur</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>