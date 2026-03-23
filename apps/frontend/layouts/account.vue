<template>
    <!--
        ACCOUNT LAYOUT — Sidebar + content area for /my-account/* pages.
        GLOBEE EQUIVALENT: layouts/account.vue
    -->
    <div class="min-h-screen flex flex-col">
        <UiNavbarTop />

        <div class="flex-1 section-container py-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <!-- Sidebar -->
                <aside class="md:col-span-1">
                    <div class="bg-white border border-gray-200 rounded-xl p-4">
                        <!-- User info -->
                        <div class="mb-4 pb-4 border-b border-gray-100">
                            <p class="font-semibold text-gray-900">{{ fullName }}</p>
                            <p class="text-sm text-gray-500">{{ customer?.email }}</p>
                        </div>

                        <!-- Nav links -->
                        <nav class="space-y-1">
                            <NuxtLink
                                v-for="link in navLinks"
                                :key="link.to"
                                :to="link.to"
                                class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm no-underline transition-colors"
                                :class="isActive(link.to) ? 'bg-primary-50 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50'"
                            >
                                <span>{{ link.icon }}</span>
                                <span>{{ link.label }}</span>
                            </NuxtLink>

                            <button
                                class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-left"
                                @click="handleLogout"
                            >
                                <span>🚪</span>
                                <span>Logout</span>
                            </button>
                        </nav>
                    </div>
                </aside>

                <!-- Main content -->
                <main class="md:col-span-3">
                    <slot />
                </main>
            </div>
        </div>

        <UiFooter />
    </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { customer, fullName, logout } = useCustomer();

const navLinks = [
    { to: '/my-account', label: 'Dashboard', icon: '📊' },
    { to: '/my-account/personal-data', label: 'Personal Data', icon: '👤' },
    { to: '/my-account/my-orders', label: 'My Orders', icon: '📦' },
    { to: '/my-account/my-esims', label: 'My eSIMs', icon: '📱' },
];

const isActive = (path: string) => {
    if (path === '/my-account') return route.path === '/my-account';
    return route.path.startsWith(path);
};

const handleLogout = async () => {
    await logout();
    navigateTo('/');
};
</script>
