<template>
    <div class="section-container py-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <!-- Empty cart -->
        <div v-if="!cart || cart.lineItems.length === 0" class="text-center py-20">
            <p class="text-5xl mb-4">🛒</p>
            <p class="text-xl text-gray-500 mb-2">Your cart is empty</p>
            <p class="text-gray-400 mb-6">Add some eSIM plans to get started</p>
            <NuxtLink to="/" class="inline-block bg-primary hover:bg-primary-700 text-white font-medium px-6 py-3 rounded-lg no-underline transition-colors">
                Browse Plans
            </NuxtLink>
        </div>

        <!-- Cart with items -->
        <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Items list -->
            <div class="lg:col-span-2 space-y-4">
                <div
                    v-for="item in cart.lineItems"
                    :key="item.id"
                    class="flex gap-4 p-4 bg-white border border-gray-200 rounded-xl"
                >
                    <img :src="item.image" :alt="item.name" class="w-20 h-20 rounded-lg object-cover flex-shrink-0" />

                    <div class="flex-1 min-w-0">
                        <NuxtLink :to="`/product/${item.slug}/${item.productId}`" class="font-semibold text-gray-900 hover:text-primary no-underline">
                            {{ item.name }}
                        </NuxtLink>
                        <p class="text-sm text-gray-500 mt-1">
                            {{ item.customFields.data }} · {{ item.customFields.validity }} · {{ item.customFields.coverage }}
                        </p>

                        <div class="flex items-center justify-between mt-3">
                            <div class="flex items-center gap-2">
                                <button class="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50" @click="updateQuantity(item.id, item.quantity - 1)">-</button>
                                <span class="w-8 text-center font-medium">{{ item.quantity }}</span>
                                <button class="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50" @click="updateQuantity(item.id, item.quantity + 1)">+</button>
                            </div>
                            <span class="font-bold text-primary text-lg">${{ (item.price * item.quantity).toFixed(2) }}</span>
                        </div>
                    </div>

                    <button class="text-gray-400 hover:text-red-500 transition-colors self-start p-1 text-lg" @click="removeFromCart(item.id)">✕</button>
                </div>
            </div>

            <!-- Order Summary -->
            <div class="lg:col-span-1">
                <div class="bg-gray-50 rounded-xl p-6 sticky top-24">
                    <h2 class="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
                    <div class="space-y-3 mb-6">
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-500">Items ({{ cart.totalItems }})</span>
                            <span class="text-gray-900">${{ cart.totalPrice.toFixed(2) }}</span>
                        </div>
                        <div class="flex justify-between text-sm">
                            <span class="text-gray-500">Delivery</span>
                            <span class="text-green-600 font-medium">Free (Instant)</span>
                        </div>
                    </div>
                    <div class="border-t border-gray-200 pt-4 mb-6">
                        <div class="flex justify-between">
                            <span class="text-lg font-bold text-gray-900">Total</span>
                            <span class="text-lg font-bold text-primary">${{ cart.totalPrice.toFixed(2) }}</span>
                        </div>
                    </div>
                    <button class="w-full bg-primary hover:bg-primary-700 text-white font-semibold py-3.5 rounded-lg transition-colors">
                        Proceed to Checkout
                    </button>
                    <NuxtLink to="/" class="block text-center text-sm text-primary mt-4 no-underline hover:underline">
                        Continue Shopping
                    </NuxtLink>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const { cart, fetchCart, removeFromCart, updateQuantity } = useCart();

await useAsyncData('cart', () => fetchCart());
</script>
