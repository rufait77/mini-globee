<template>
    <!--
        CATCH-ALL CMS PAGE
        URL: /anything-here → fetches that story from Storyblok

        GLOBEE EQUIVALENT: pages/[...slug].vue

        HOW IT WORKS:
        1. Someone creates a page called "about-us" in Storyblok dashboard
        2. User visits /about-us
        3. Nuxt doesn't find a matching file in /pages (no about-us.vue)
        4. This catch-all [...slug].vue kicks in
        5. It fetches the "about-us" story from Storyblok
        6. Renders the blocks (HeroBanner, RichContent, etc.)

        This means: Marketing can create ANY new page without a developer!
    -->
    <div>
        <!-- Loading -->
        <div v-if="!story" class="section-container py-20 text-center">
            <p class="text-xl text-gray-500">Page not found</p>
            <NuxtLink to="/" class="text-primary mt-4 inline-block no-underline hover:underline">
                Back to Home
            </NuxtLink>
        </div>

        <!-- CMS Content -->
        <StoryblokComponent v-if="story" :blok="story.content" />
    </div>
</template>

<script setup lang="ts">
const route = useRoute();
const slug = computed(() => {
    const params = route.params.slug;
    return Array.isArray(params) ? params.join('/') : params || 'home';
});

let story: any = null;
try {
    story = await useAsyncStoryblok(slug.value, {
        version: 'draft',
    });
} catch (e) {
    // Story not found — the "Page not found" fallback shows
}
</script>
