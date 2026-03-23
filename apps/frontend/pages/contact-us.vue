<template>
    <!--
        CONTACT US PAGE
        GLOBEE EQUIVALENT: pages/contact-us.vue
    -->
    <div class="section-container py-12">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Contact Us</h1>
        <p class="text-gray-500 mb-8">Have a question? We'd love to hear from you.</p>

        <div class="max-w-lg">
            <form class="space-y-4" @submit.prevent="handleSubmit">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                        v-model="form.name"
                        type="text"
                        required
                        class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                        v-model="form.email"
                        type="email"
                        required
                        class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                        v-model="form.message"
                        rows="5"
                        required
                        class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-none"
                    />
                </div>
                <button
                    type="submit"
                    class="bg-primary hover:bg-primary-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
                >
                    Send Message
                </button>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
const { success } = useNotification();

const form = reactive({
    name: '',
    email: '',
    message: '',
});

const handleSubmit = () => {
    // In real Globee: sdk.unified.contactForm({ name, email, message })
    success('Message sent! We\'ll get back to you soon.');
    form.name = '';
    form.email = '';
    form.message = '';
};
</script>
