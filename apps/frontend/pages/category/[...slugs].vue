<template>
    <div class="section-container py-8">
        <nav class="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <NuxtLink to="/" class="hover:text-primary no-underline">Home</NuxtLink>
            <span>/</span>
            <span class="text-gray-900">{{ category?.name || 'Category' }}</span>
        </nav>

        <div v-if="category" class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ category.name }} eSIM Plans</h1>
            <p class="text-gray-500">{{ category.description }}</p>
        </div>

        <div v-if="productsLoading" class="flex justify-center py-20">
            <div class="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>

        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <UiProductCard
                v-for="prod in products"
                :key="prod.id"
                :product="prod"
                @add-to-cart="(id) => addToCart(id)"
            />
        </div>

        <div v-if="!productsLoading && products.length === 0" class="text-center py-20 text-gray-500">
            <p class="text-lg">No products in this category yet.</p>
            <NuxtLink to="/" class="inline-block mt-4 bg-primary text-white px-6 py-2 rounded-lg no-underline">Back to Home</NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">
const route = useRoute();
const slug = computed(() => {
    const slugs = route.params.slugs;
    return Array.isArray(slugs) ? slugs[0] : slugs;
});

const { category, fetchCategory } = useCategories();
const { products, loading: productsLoading, searchProducts } = useProducts();
const { addToCart } = useCart();

await useAsyncData(`category-${slug.value}`, async () => {
    await fetchCategory({ slug: slug.value });
    if (category.value) {
        await searchProducts({ categoryId: category.value.id });
    }
    return true;
});
</script>
