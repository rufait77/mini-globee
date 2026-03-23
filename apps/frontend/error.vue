<template>
    <!--
        ERROR PAGE — Shown for 404s and other errors.
        GLOBEE EQUIVALENT: error.vue
    -->
    <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div class="text-center">
            <p class="text-8xl font-bold text-gray-200 mb-4">{{ error?.statusCode || 500 }}</p>
            <h1 class="text-2xl font-bold text-gray-900 mb-3">
                {{ error?.statusCode === 404 ? 'Page Not Found' : 'Something went wrong' }}
            </h1>
            <p class="text-gray-500 mb-6">
                {{ error?.message || 'An unexpected error occurred' }}
            </p>
            <button
                class="bg-primary hover:bg-primary-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
                @click="handleClear"
            >
                Back to Home
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    error: {
        statusCode: number;
        message: string;
    };
}>();

const handleClear = () => {
    clearError({ redirect: '/' });
};
</script>
