<template>
    <!--
        SITE FOOTER
        GLOBEE EQUIVALENT: components/ui/Footer.vue
    -->
    <footer class="bg-gray-900 text-gray-300 mt-16">
        <div class="section-container py-12">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <!-- Brand -->
                <div>
                    <h3 class="text-xl font-bold text-white mb-3">MiniGlobee</h3>
                    <p class="text-sm text-gray-400 leading-relaxed">
                        Stay connected anywhere you go with our eSIM plans.
                        Practice project built to learn the Alokai + Storyblok tech stack.
                    </p>
                </div>

                <!-- Quick Links -->
                <div>
                    <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-3">Shop</h4>
                    <ul class="space-y-2">
                        <li><NuxtLink to="/category/asia" class="text-sm text-gray-400 hover:text-white transition-colors no-underline">Asia eSIMs</NuxtLink></li>
                        <li><NuxtLink to="/category/europe" class="text-sm text-gray-400 hover:text-white transition-colors no-underline">Europe eSIMs</NuxtLink></li>
                        <li><NuxtLink to="/category/americas" class="text-sm text-gray-400 hover:text-white transition-colors no-underline">Americas eSIMs</NuxtLink></li>
                        <li><NuxtLink to="/category/global" class="text-sm text-gray-400 hover:text-white transition-colors no-underline">Global eSIMs</NuxtLink></li>
                    </ul>
                </div>

                <!-- Account -->
                <div>
                    <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-3">Account</h4>
                    <ul class="space-y-2">
                        <li><NuxtLink to="/login" class="text-sm text-gray-400 hover:text-white transition-colors no-underline">Login</NuxtLink></li>
                        <li><NuxtLink to="/signup" class="text-sm text-gray-400 hover:text-white transition-colors no-underline">Sign Up</NuxtLink></li>
                        <li><NuxtLink to="/my-account" class="text-sm text-gray-400 hover:text-white transition-colors no-underline">My Account</NuxtLink></li>
                        <li><NuxtLink to="/cart" class="text-sm text-gray-400 hover:text-white transition-colors no-underline">Cart</NuxtLink></li>
                    </ul>
                </div>

                <!-- Info -->
                <div>
                    <h4 class="text-sm font-semibold text-white uppercase tracking-wider mb-3">About</h4>
                    <ul class="space-y-2">
                        <li><NuxtLink to="/contact-us" class="text-sm text-gray-400 hover:text-white transition-colors no-underline">Contact Us</NuxtLink></li>
                        <li><span class="text-sm text-gray-400">Built with Nuxt 3 + Alokai</span></li>
                    </ul>
                </div>
            </div>

            <!-- Bottom bar -->
            <div class="border-t border-gray-700 mt-8 pt-8 text-center">
                <p class="text-sm text-gray-500">&copy; {{ new Date().getFullYear() }} MiniGlobee. Practice project for learning Alokai + Storyblok.</p>
            </div>
        </div>
    </footer>
</template>
