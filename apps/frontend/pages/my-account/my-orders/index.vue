<template>
    <!--
        MY ORDERS PAGE
        GLOBEE EQUIVALENT: pages/my-account/my-orders/index.vue
    -->
    <div>
        <h1 class="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>

        <div v-if="orders.length === 0" class="text-center py-16 text-gray-500">
            <p class="text-4xl mb-3">📦</p>
            <p class="text-lg">No orders yet</p>
            <NuxtLink to="/" class="text-primary no-underline hover:underline mt-2 inline-block">Start shopping</NuxtLink>
        </div>

        <div v-else class="space-y-4">
            <div
                v-for="order in orders"
                :key="order.id"
                class="bg-white border border-gray-200 rounded-xl p-5"
            >
                <div class="flex items-center justify-between mb-3">
                    <div>
                        <span class="font-semibold text-gray-900">Order #{{ order.id }}</span>
                        <span class="text-sm text-gray-500 ml-3">{{ formatDate(order.createdAt) }}</span>
                    </div>
                    <span
                        class="text-xs font-medium px-2.5 py-1 rounded-full"
                        :class="statusClass(order.status)"
                    >
                        {{ order.status }}
                    </span>
                </div>

                <div class="space-y-2">
                    <div v-for="item in order.items" :key="item.productId" class="flex justify-between text-sm">
                        <span class="text-gray-600">{{ item.productName }} × {{ item.quantity }}</span>
                        <span class="text-gray-900 font-medium">${{ (item.price * item.quantity).toFixed(2) }}</span>
                    </div>
                </div>

                <div class="border-t border-gray-100 mt-3 pt-3 flex justify-between">
                    <span class="text-sm text-gray-500">Total</span>
                    <span class="font-bold text-primary">${{ order.total.toFixed(2) }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' });

const { orders, fetchOrders } = useCustomer();

await useAsyncData('orders', () => fetchOrders());

const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
});

const statusClass = (status: string) => ({
    pending: 'bg-yellow-100 text-yellow-700',
    processing: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
}[status] || 'bg-gray-100 text-gray-700');
</script>
