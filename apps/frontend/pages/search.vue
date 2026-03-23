<template>
    <div class="section-container py-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Search eSIM Plans</h1>

        <div class="max-w-xl mb-8">
            <input
                v-model="searchQuery"
                type="search"
                placeholder="Search by country, region, or plan name..."
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none text-lg"
                @keyup.enter="handleSearch"
            />
        </div>

        <div v-if="productsLoading" class="flex justify-center py-20">
            <div class="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>

        <div v-else-if="products.length > 0">
            <p class="text-sm text-gray-500 mb-4">{{ pagination.totalProducts }} results found</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                <UiProductCard
                    v-for="prod in products"
                    :key="prod.id"
                    :product="prod"
                    @add-to-cart="(id) => addToCart(id)"
                />
            </div>
        </div>

        <div v-else-if="hasSearched" class="text-center py-20 text-gray-500">
            <p class="text-lg">No results for "{{ lastQuery }}"</p>
            <p class="text-sm mt-1">Try searching for a country like "Japan" or "Europe"</p>
        </div>
    </div>
</template>

<script setup lang="ts">
const { products, loading: productsLoading, pagination, searchProducts } = useProducts();
const { addToCart } = useCart();

const searchQuery = ref('');
const lastQuery = ref('');
const hasSearched = ref(false);

const route = useRoute();
if (route.query.q) {
    searchQuery.value = route.query.q as string;
    lastQuery.value = searchQuery.value;
    hasSearched.value = true;
    await useAsyncData('search', () => searchProducts({ query: searchQuery.value }));
}

const handleSearch = async () => {
    if (!searchQuery.value.trim()) return;
    lastQuery.value = searchQuery.value;
    hasSearched.value = true;
    await searchProducts({ query: searchQuery.value });
};
</script>
