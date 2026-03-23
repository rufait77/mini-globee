<template>
    <!--
        MY ESIMS PAGE
        GLOBEE EQUIVALENT: pages/my-account/my-esims/index.vue

        Shows active and expired eSIMs (from completed orders).
    -->
    <div>
        <h1 class="text-2xl font-bold text-gray-900 mb-6">My eSIMs</h1>

        <!-- Tabs -->
        <div class="flex gap-4 mb-6 border-b border-gray-200">
            <button
                class="pb-3 text-sm font-medium transition-colors border-b-2"
                :class="activeTab === 'active' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'"
                @click="activeTab = 'active'"
            >
                Active eSIMs ({{ activeEsims.length }})
            </button>
            <button
                class="pb-3 text-sm font-medium transition-colors border-b-2"
                :class="activeTab === 'expired' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'"
                @click="activeTab = 'expired'"
            >
                Expired eSIMs ({{ expiredEsims.length }})
            </button>
        </div>

        <!-- Active eSIMs -->
        <div v-if="activeTab === 'active'">
            <div v-if="activeEsims.length === 0" class="text-center py-16 text-gray-500">
                <p class="text-4xl mb-3">📱</p>
                <p>No active eSIMs</p>
            </div>
            <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div v-for="esim in activeEsims" :key="esim.id" class="bg-white border border-green-200 rounded-xl p-5">
                    <div class="flex items-center justify-between mb-3">
                        <span class="font-semibold text-gray-900">{{ esim.name }}</span>
                        <span class="text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-700">Active</span>
                    </div>
                    <div class="space-y-1 text-sm text-gray-600">
                        <p>Data: <span class="font-medium text-gray-900">{{ esim.data }}</span></p>
                        <p>Expires: <span class="font-medium text-gray-900">{{ esim.expires }}</span></p>
                    </div>
                    <div class="mt-3 bg-gray-100 rounded-full h-2 overflow-hidden">
                        <div class="bg-primary h-full rounded-full" :style="{ width: esim.usage + '%' }" />
                    </div>
                    <p class="text-xs text-gray-500 mt-1">{{ esim.usage }}% data used</p>
                </div>
            </div>
        </div>

        <!-- Expired eSIMs -->
        <div v-if="activeTab === 'expired'">
            <div v-if="expiredEsims.length === 0" class="text-center py-16 text-gray-500">
                <p class="text-4xl mb-3">📱</p>
                <p>No expired eSIMs</p>
            </div>
            <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div v-for="esim in expiredEsims" :key="esim.id" class="bg-white border border-gray-200 rounded-xl p-5 opacity-60">
                    <div class="flex items-center justify-between mb-3">
                        <span class="font-semibold text-gray-900">{{ esim.name }}</span>
                        <span class="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-500">Expired</span>
                    </div>
                    <div class="space-y-1 text-sm text-gray-500">
                        <p>Data: {{ esim.data }}</p>
                        <p>Expired: {{ esim.expires }}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' });

const activeTab = ref<'active' | 'expired'>('active');

// Mock eSIM data (in real Globee, this comes from useItemUsage composable)
const activeEsims = ref([
    { id: 'esim-1', name: 'Japan eSIM - 10GB', data: '10GB', expires: 'Apr 15, 2026', usage: 35 },
    { id: 'esim-2', name: 'Europe eSIM - 5GB', data: '5GB', expires: 'Apr 20, 2026', usage: 68 },
]);

const expiredEsims = ref([
    { id: 'esim-3', name: 'Global eSIM - 5GB', data: '5GB', expires: 'Feb 28, 2026', usage: 100 },
]);
</script>
