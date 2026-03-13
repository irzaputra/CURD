<script setup>
defineProps(['modelValue', 'startEdit']);
const emit = defineEmits(['update:modelValue', 'submit', 'cancel']);
</script>

<template>
    <div class="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 mb-8 transition-colors duration-300">
        <h2 class="text-lg font-bold mb-4 text-gray-900 dark:text-white">
            {{ startEdit ? 'Edit Post' : 'Create New Post' }}
        </h2>
        
        <div class="space-y-4">
            <input
                type="text"
                :value="modelValue.title"
                @input="emit('update:modelValue', { ...modelValue, title: $event.target.value })"
                placeholder="Post Title"
                class="w-full text-base md:text-lg px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 dark:focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-800 transition-all duration-200 outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500"
            >

            <textarea
                :value="modelValue.body"
                @input="emit('update:modelValue', { ...modelValue, body: $event.target.value })"
                placeholder="Coba iseng isi deh"
                rows="4"
                class="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 dark:focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white dark:focus:bg-gray-800 transition-all duration-200 outline-none resize-none placeholder:text-gray-400 dark:placeholder:text-gray-500"
            ></textarea>

            <div class="flex gap-2">
                <button 
                    @click="emit('submit')" 
                    class="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 dark:shadow-none active:scale-[0.98] transition-all"
                >
                    {{ startEdit ? 'Update Post' : 'Create Post' }}
                </button>
                
                <button 
                    v-if="startEdit" 
                    @click="emit('cancel')" 
                    class="px-6 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                    Cancel
                </button>
            </div>
        </div>
    </div>
</template>