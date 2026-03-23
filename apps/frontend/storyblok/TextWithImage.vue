<template>
    <!--
        TEXT WITH IMAGE — Image on one side, text on the other.
        GLOBEE EQUIVALENT: storyblok/ImageWithText.vue

        Storyblok fields:
        - title (text): Heading
        - text (textarea): Body text
        - image (asset): Image
        - image_position (option): "left" or "right"
    -->
    <section v-editable="blok" class="section-container py-16">
        <div
            class="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
            :class="{ 'md:[direction:rtl]': blok.image_position === 'right' }"
        >
            <!-- Image -->
            <div class="md:[direction:ltr]">
                <img
                    v-if="blok.image?.filename"
                    :src="blok.image.filename"
                    :alt="blok.image.alt || blok.title"
                    class="w-full rounded-xl"
                />
                <div v-else class="w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center text-gray-400">
                    No image set
                </div>
            </div>

            <!-- Text -->
            <div class="md:[direction:ltr]">
                <h2 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">{{ blok.title }}</h2>
                <p class="text-gray-600 leading-relaxed">{{ blok.text }}</p>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
defineProps<{ blok: any }>();
</script>
