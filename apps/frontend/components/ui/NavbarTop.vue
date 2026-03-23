<template>
    <!--
        TOP NAVIGATION BAR — Fixed icons and layout
    -->
    <header class="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div class="section-container">
            <div class="flex items-center justify-between h-16">
                <!-- Logo -->
                <NuxtLink to="/" class="flex items-center gap-2 no-underline">
                    <span class="text-2xl font-bold text-primary">MiniGlobee</span>
                </NuxtLink>

                <!-- Center: Category Links (hidden on mobile) -->
                <nav class="hidden md:flex items-center gap-6">
                    <NuxtLink
                        v-for="cat in categories"
                        :key="cat.id"
                        :to="`/category/${cat.slug}`"
                        class="text-sm font-medium text-gray-600 hover:text-primary transition-colors no-underline"
                    >
                        {{ cat.name }}
                    </NuxtLink>
                </nav>

                <!-- Right: Actions -->
                <div class="flex items-center gap-5">
                    <!-- Search (text icon instead of SF icon) -->
                    <NuxtLink to="/search" class="text-gray-500 hover:text-primary transition-colors no-underline text-xl" title="Search">
                        🔍
                    </NuxtLink>

                    <!-- Cart -->
                    <NuxtLink to="/cart" class="relative text-gray-500 hover:text-primary transition-colors no-underline text-xl" title="Cart">
                        🛒
                        <span
                            v-if="cartItemCount > 0"
                            class="absolute -top-2 -right-3 bg-secondary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                        >
                            {{ cartItemCount > 9 ? '9+' : cartItemCount }}
                        </span>
                    </NuxtLink>

                    <!-- Auth -->
                    <template v-if="isLoggedIn">
                        <div class="flex items-center gap-2">
                            <NuxtLink to="/my-account" class="text-sm text-primary font-medium no-underline hidden sm:inline">
                                {{ customer?.firstName }}
                            </NuxtLink>
                            <button class="text-xs text-gray-400 hover:text-red-500 transition-colors" @click="handleLogout">
                                Logout
                            </button>
                        </div>
                    </template>
                    <template v-else>
                        <NuxtLink to="/login" class="text-sm font-medium text-primary hover:text-primary-700 no-underline">
                            Login
                        </NuxtLink>
                    </template>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
const { categories, fetchCategories } = useCategories();
const { cartItemCount } = useCart();
const { customer, isLoggedIn, logout } = useCustomer();

// Fetch categories for nav (only once)
if (categories.value.length === 0) {
    fetchCategories();
}

const handleLogout = async () => {
    await logout();
    navigateTo('/');
};
</script>
