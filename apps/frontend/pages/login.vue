<template>
    <div class="w-full max-w-md">
        <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <h1 class="text-2xl font-bold text-center text-gray-900 mb-1">Welcome back</h1>
            <p class="text-center text-gray-500 mb-6">Login to your MiniGlobee account</p>

            <div v-if="error" class="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">{{ error }}</div>

            <form @submit.prevent="handleLogin" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                        v-model="email"
                        type="email"
                        required
                        placeholder="test@miniglobee.com"
                        class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                        v-model="password"
                        type="password"
                        required
                        placeholder="password123"
                        class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
                    />
                </div>
                <button
                    type="submit"
                    :disabled="loading"
                    class="w-full bg-primary hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-60"
                >
                    {{ loading ? 'Logging in...' : 'Login' }}
                </button>
            </form>

            <p class="text-center text-sm text-gray-500 mt-6">
                Don't have an account?
                <NuxtLink to="/signup" class="text-primary font-medium no-underline hover:underline">Sign up</NuxtLink>
            </p>

            <div class="mt-6 p-3 bg-primary-50 rounded-lg text-xs text-gray-600">
                <strong>Test credentials:</strong> test@miniglobee.com / password123
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth' });

const router = useRouter();
const { login, loading, error } = useCustomer();
const { fetchCart } = useCart();

const email = ref('');
const password = ref('');

const { success } = useNotification();

const handleLogin = async () => {
    const result = await login(email.value, password.value);
    if (result.success) {
        await fetchCart();
        success('Welcome back!');
        router.push('/my-account');
    }
};
</script>
