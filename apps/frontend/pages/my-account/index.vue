<template>
    <!--
        ACCOUNT DASHBOARD
        GLOBEE EQUIVALENT: pages/my-account/index.vue
    -->
    <div>
        <h1 class="text-2xl font-bold text-gray-900 mb-6">My Account</h1>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <NuxtLink
                v-for="card in cards"
                :key="card.to"
                :to="card.to"
                class="p-6 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow no-underline group"
            >
                <span class="text-3xl mb-3 block">{{ card.icon }}</span>
                <h3 class="font-semibold text-gray-900 group-hover:text-primary transition-colors">{{ card.title }}</h3>
                <p class="text-sm text-gray-500 mt-1">{{ card.description }}</p>
            </NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' });

const cards = [
    { to: '/my-account/personal-data', icon: '👤', title: 'Personal Data', description: 'Edit your name and email' },
    { to: '/my-account/my-orders', icon: '📦', title: 'My Orders', description: 'View your order history' },
    { to: '/my-account/my-esims', icon: '📱', title: 'My eSIMs', description: 'Manage active and expired eSIMs' },
    { to: '/cart', icon: '🛒', title: 'Shopping Cart', description: 'View items in your cart' },
];
</script>
