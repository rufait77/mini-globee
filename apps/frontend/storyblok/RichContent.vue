<template>
    <!--
        RICH CONTENT — Renders rich text from Storyblok.
        GLOBEE EQUIVALENT: storyblok/RichContent.vue

        Storyblok fields:
        - content (richtext): Rich text content from Storyblok editor
    -->
    <section v-editable="blok" class="section-container py-12">
        <div class="prose prose-lg max-w-3xl mx-auto" v-html="renderedContent" />
    </section>
</template>

<script setup lang="ts">
import { renderRichText } from '@storyblok/nuxt';

const props = defineProps<{ blok: any }>();

const renderedContent = computed(() => {
    if (props.blok.content) {
        return renderRichText(props.blok.content);
    }
    return '';
});
</script>
