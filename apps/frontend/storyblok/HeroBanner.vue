<template>
    <section
        v-editable="blok"
        class="py-16 lg:py-24 text-white"
        :style="{ background: blok.background_color || 'linear-gradient(135deg, #018937, #015f25)' }"
    >
        <div class="section-container text-center">
            <h1 class="text-4xl lg:text-5xl font-bold mb-4">
                {{ blok.title || 'Welcome to MiniGlobee' }}
            </h1>
            <p class="text-lg lg:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                {{ blok.subtitle || 'Your eSIM store powered by Storyblok' }}
            </p>
            <!-- Fixed: green bg + white text so button is visible -->
            <NuxtLink
                v-if="blok.button_text"
                :to="blok.button_link || '/'"
                class="hero-btn"
            >
                {{ blok.button_text }}
            </NuxtLink>
        </div>
    </section>
</template>

<script setup lang="ts">
defineProps<{ blok: any }>();
</script>

<style scoped>
.hero-btn {
    display: inline-block;
    padding: 12px 32px;
    border: 2px solid white;
    border-radius: 999px;
    color: white;
    font-weight: 600;
    font-size: 1rem;
    text-decoration: none;
    transition: all 0.2s;
}
.hero-btn:hover {
    background: white;
    color: #018937;
}
</style>
