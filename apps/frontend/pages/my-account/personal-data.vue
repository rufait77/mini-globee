<template>
    <!--
        PERSONAL DATA PAGE
        GLOBEE EQUIVALENT: pages/my-account/personal-data.vue
    -->
    <div>
        <h1 class="text-2xl font-bold text-gray-900 mb-6">Personal Data</h1>

        <div class="bg-white border border-gray-200 rounded-xl p-6 max-w-lg">
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input
                        v-model="firstName"
                        type="text"
                        class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                        v-model="lastName"
                        type="text"
                        class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                        :value="customer?.email"
                        type="email"
                        disabled
                        class="w-full px-3 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-500"
                    />
                    <p class="text-xs text-gray-400 mt-1">Email cannot be changed</p>
                </div>

                <div class="pt-2">
                    <button
                        class="bg-primary hover:bg-primary-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
                        @click="handleSave"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' });

const { customer } = useCustomer();
const { success } = useNotification();

const firstName = ref(customer.value?.firstName || '');
const lastName = ref(customer.value?.lastName || '');

const handleSave = () => {
    // In real Globee: sdk.unified.updateCustomer({ firstName, lastName })
    // Here we just show a notification since it's mock data
    success('Personal data updated!');
};
</script>
