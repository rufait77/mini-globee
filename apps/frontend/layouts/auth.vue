<template>
    <!--
        AUTH LAYOUT
        GLOBEE EQUIVALENT: layouts/auth.vue

        Minimal layout for login/signup pages — no full nav or footer.
    -->
    <div class="min-h-screen bg-gray-50 flex flex-col">
        <!-- Simple header -->
        <header class="py-6 text-center">
            <NuxtLink to="/" class="text-2xl font-bold text-primary no-underline">
                MiniGlobee
            </NuxtLink>
        </header>

        <!-- Content -->
        <main class="flex-1 flex items-start justify-center px-4 pt-4">
            <slot />
        </main>

        <!-- Minimal footer -->
        <footer class="py-6 text-center text-sm text-gray-400">
            &copy; {{ new Date().getFullYear() }} MiniGlobee
        </footer>
    </div>
</template>
