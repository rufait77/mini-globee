<template>
    <section v-editable="blok" class="section-container py-16">
        <h2 v-if="blok.title" class="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-12">
            {{ blok.title }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
                v-for="feature in blok.features"
                :key="feature._uid"
                v-editable="feature"
                class="text-center p-6 rounded-xl bg-gray-50"
            >
                <div class="text-5xl mb-4">{{ feature.icon || '✨' }}</div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ feature.title }}</h3>
                <p class="text-gray-500 text-sm leading-relaxed">{{ feature.description }}</p>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
defineProps<{ blok: any }>();
</script>
