<template>
    <div class="section-container py-8">
        <!-- Breadcrumb -->
        <nav class="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <NuxtLink to="/" class="hover:text-primary no-underline">Home</NuxtLink>
            <span>/</span>
            <NuxtLink v-if="product" :to="`/category/${product.categoryId}`" class="hover:text-primary no-underline">{{ product.categoryName }}</NuxtLink>
            <span v-if="product">/</span>
            <span v-if="product" class="text-gray-900">{{ product.name }}</span>
        </nav>

        <!-- Loading -->
        <div v-if="loading" class="flex justify-center py-20">
            <div class="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>

        <!-- Product -->
        <div v-else-if="product" class="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <!-- Image -->
            <div class="rounded-xl overflow-hidden bg-gray-100">
                <img :src="product.images[0]?.url" :alt="product.images[0]?.alt" class="w-full object-cover" />
            </div>

            <!-- Info -->
            <div>
                <span class="inline-block bg-primary-50 text-primary-600 text-xs font-semibold px-2.5 py-1 rounded mb-3">
                    {{ product.region }}
                </span>

                <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ product.name }}</h1>

                <!-- Rating -->
                <div class="flex items-center gap-2 mb-4">
                    <div class="flex text-yellow-400">
                        <span v-for="i in 5" :key="i">{{ i <= Math.round(product.rating) ? '★' : '☆' }}</span>
                    </div>
                    <span class="text-sm text-gray-500">({{ product.reviewCount }} reviews)</span>
                </div>

                <!-- Price -->
                <div class="mb-6">
                    <span v-if="product.price.special" class="text-xl text-gray-400 line-through mr-2">
                        ${{ product.price.regular.toFixed(2) }}
                    </span>
                    <span class="text-3xl font-bold text-primary">
                        ${{ (product.price.special ?? product.price.regular).toFixed(2) }}
                    </span>
                </div>

                <!-- eSIM Details Card -->
                <div class="bg-gray-50 rounded-lg p-5 mb-6">
                    <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Plan Details</h3>
                    <div class="grid grid-cols-2 gap-4">
                        <div><p class="text-xs text-gray-500">Data</p><p class="font-semibold text-gray-900">{{ product.customFields.data }}</p></div>
                        <div><p class="text-xs text-gray-500">Validity</p><p class="font-semibold text-gray-900">{{ product.customFields.validity }}</p></div>
                        <div><p class="text-xs text-gray-500">Coverage</p><p class="font-semibold text-gray-900">{{ product.customFields.coverage }}</p></div>
                        <div><p class="text-xs text-gray-500">Speed</p><p class="font-semibold text-gray-900">{{ product.customFields.speed }}</p></div>
                    </div>
                </div>

                <!-- Stock -->
                <p v-if="product.inStock" class="text-sm text-green-600 font-medium mb-4">✓ In Stock — Instant delivery</p>
                <p v-else class="text-sm text-red-500 font-medium mb-4">✗ Currently out of stock</p>

                <!-- Add to Cart -->
                <button
                    class="w-full bg-primary hover:bg-primary-700 text-white font-semibold py-3.5 rounded-lg transition-colors disabled:opacity-50"
                    :disabled="!product.inStock"
                    @click="handleAddToCart"
                >
                    {{ addedToCart ? '✓ Added to Cart!' : 'Add to Cart' }}
                </button>

                <!-- Description -->
                <div class="mt-8">
                    <h3 class="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                    <p class="text-gray-600 leading-relaxed">{{ product.description }}</p>
                </div>
            </div>
        </div>

        <!-- Related Products -->
        <section v-if="relatedProducts.length > 0" class="mt-16">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Related Plans</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <UiProductCard
                    v-for="related in relatedProducts"
                    :key="related.id"
                    :product="related"
                    @add-to-cart="(id) => addToCart(id)"
                />
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { product, relatedProducts, loading, fetchProduct } = useProducts();
const { addToCart } = useCart();
const addedToCart = ref(false);

// useAsyncData fixes the blank page on client-side navigation
await useAsyncData(`product-${route.params.id}`, () =>
    fetchProduct({ id: route.params.id as string }),
);

const handleAddToCart = async () => {
    if (!product.value) return;
    await addToCart(product.value.id);
    addedToCart.value = true;
    setTimeout(() => { addedToCart.value = false; }, 2000);
};
</script>
