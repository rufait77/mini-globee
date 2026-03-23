<template>
    <!--
        OFFLINE PAGE — Shown when the user has no internet (PWA fallback).
        GLOBEE EQUIVALENT: pages/offline.vue
    -->
    <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div class="text-center">
            <p class="text-6xl mb-6">📡</p>
            <h1 class="text-3xl font-bold text-gray-900 mb-3">You're Offline</h1>
            <p class="text-gray-500 mb-6 max-w-md mx-auto">
                It looks like you've lost your internet connection. Check your connection and try again.
            </p>
            <button
                class="bg-primary hover:bg-primary-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
                @click="retry"
            >
                Try Again
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false }); // No header/footer on offline page

const retry = () => {
    window.location.reload();
};
</script>
