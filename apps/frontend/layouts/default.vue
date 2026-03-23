<template>
    <!--
        DEFAULT LAYOUT
        GLOBEE EQUIVALENT: layouts/default.vue

        Wraps most pages with:
        - Top navigation bar
        - Main content area
        - Footer
    -->
    <div class="min-h-screen flex flex-col">
        <UiNavbarTop />

        <main class="flex-1">
            <slot />
        </main>

        <UiFooter />
    </div>
</template>
