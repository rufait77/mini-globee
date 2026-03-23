<template>
    <div class="w-full max-w-md">
        <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
            <h1 class="text-2xl font-bold text-center text-gray-900 mb-1">Create Account</h1>
            <p class="text-center text-gray-500 mb-6">Join MiniGlobee and start exploring</p>

            <div v-if="error" class="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">{{ error }}</div>

            <form @submit.prevent="handleSignup" class="space-y-4">
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                        <input v-model="firstName" type="text" required class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                        <input v-model="lastName" type="text" required class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input v-model="email" type="email" required class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input v-model="password" type="password" required minlength="8" class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
                    <p class="text-xs text-gray-400 mt-1">At least 8 characters</p>
                </div>
                <button
                    type="submit"
                    :disabled="loading"
                    class="w-full bg-primary hover:bg-primary-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-60"
                >
                    {{ loading ? 'Creating account...' : 'Sign Up' }}
                </button>
            </form>

            <p class="text-center text-sm text-gray-500 mt-6">
                Already have an account?
                <NuxtLink to="/login" class="text-primary font-medium no-underline hover:underline">Login</NuxtLink>
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth' });

const router = useRouter();
const { register, loading, error } = useCustomer();
const { fetchCart } = useCart();

const firstName = ref('');
const lastName = ref('');
const email = ref('');
const password = ref('');

const handleSignup = async () => {
    const result = await register({
        firstName: firstName.value,
        lastName: lastName.value,
        email: email.value,
        password: password.value,
    });
    if (result.success) {
        await fetchCart();
        router.push('/');
    }
};
</script>
