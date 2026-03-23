<template>
    <!--
        PAGE — Root wrapper for all CMS pages.
        GLOBEE EQUIVALENT: storyblok/Page.vue

        Every Storyblok "story" (page) uses this as the root component.
        It loops through blok.body and renders each child block dynamically.

        HOW IT WORKS:
        1. Editor adds blocks to a page in Storyblok dashboard (HeroBanner, FAQ, etc.)
        2. Storyblok stores them in story.content.body as an array
        3. This component loops through that array
        4. StoryblokComponent renders the matching Vue component for each block
        5. v-editable makes the block clickable in the visual editor
    -->
    <div v-editable="blok">
        <StoryblokComponent
            v-for="childBlok in blok.body"
            :key="childBlok._uid"
            :blok="childBlok"
        />
    </div>
</template>

<script setup lang="ts">
defineProps<{
    blok: {
        body: any[];
        [key: string]: any;
    };
}>();
</script>
