<template>
    <section v-editable="blok" class="bg-gray-50 py-16">
        <div class="section-container">
            <h2 v-if="blok.title" class="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-12">
                {{ blok.title }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div
                    v-for="(step, index) in blok.steps"
                    :key="step._uid"
                    v-editable="step"
                    class="text-center"
                >
                    <!-- Fixed: w-12 h-12 makes it a small circle, not full-width -->
                    <div class="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 flex-shrink-0">
                        {{ index + 1 }}
                    </div>
                    <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ step.title }}</h3>
                    <p class="text-gray-500 text-sm leading-relaxed">{{ step.description }}</p>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
defineProps<{ blok: any }>();
</script>

<style scoped>
/* Ensure the circle doesn't stretch */
div[class*="rounded-full"] {
    min-width: 3rem;
    max-width: 3rem;
    min-height: 3rem;
    max-height: 3rem;
}
</style>
