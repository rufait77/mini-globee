<template>
    <!--
        HOMEPAGE — Now has TWO sections:
        1. CMS CONTENT from Storyblok (hero, features, FAQ — editable by non-devs)
        2. PRODUCT GRID from middleware API (product data from our mock backend)

        This is EXACTLY how Globee works:
        - Marketing edits the hero banner and features in Storyblok dashboard
        - Products come from BigCommerce via the middleware
    -->
    <div>
        <!-- SECTION 1: Storyblok CMS Content -->
        <template v-if="story">
            <StoryblokComponent
                v-for="blok in story.content.body"
                :key="blok._uid"
                :blok="blok"
            />
        </template>

        <!-- Fallback hero if Storyblok isn't set up yet -->
        <section v-else class="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 lg:py-24">
            <div class="section-container text-center">
                <h1 class="text-4xl lg:text-5xl font-bold mb-4">Stay Connected Anywhere</h1>
                <p class="text-lg lg:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                    Instant eSIM data plans for 100+ countries. Set up your Storyblok content to customize this section!
                </p>
                <button class="bg-white text-primary-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors" @click="scrollToProducts">
                    Browse Plans
                </button>
            </div>
        </section>

        <!-- SECTION 2: Categories from API -->
        <section class="section-container py-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Browse by Region</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <NuxtLink
                    v-for="cat in categories"
                    :key="cat.id"
                    :to="`/category/${cat.slug}`"
                    class="relative rounded-xl overflow-hidden group h-36 no-underline"
                >
                    <img :src="cat.image" :alt="cat.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div class="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                        <div class="text-center">
                            <h3 class="text-white font-bold text-lg">{{ cat.name }}</h3>
                            <p class="text-white/80 text-sm">{{ cat.productCount }} plans</p>
                        </div>
                    </div>
                </NuxtLink>
            </div>
        </section>

        <!-- SECTION 3: Product Grid from API -->
        <section id="products" class="section-container pb-16">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-2xl font-bold text-gray-900">All eSIM Plans</h2>
                <div class="hidden sm:flex gap-2">
                    <button
                        class="text-sm px-3 py-1.5 rounded-full border transition-colors"
                        :class="!selectedCategory ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-300 hover:border-primary'"
                        @click="filterByCategory(null)"
                    >
                        All
                    </button>
                    <button
                        v-for="cat in categories"
                        :key="cat.id"
                        class="text-sm px-3 py-1.5 rounded-full border transition-colors"
                        :class="selectedCategory === cat.id ? 'bg-primary text-white border-primary' : 'bg-white text-gray-600 border-gray-300 hover:border-primary'"
                        @click="filterByCategory(cat.id)"
                    >
                        {{ cat.name }}
                    </button>
                </div>
            </div>

            <div v-if="productsLoading" class="flex justify-center py-20">
                <div class="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>

            <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                <UiProductCard
                    v-for="prod in products"
                    :key="prod.id"
                    :product="prod"
                    @add-to-cart="handleAddToCart"
                />
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
const { products, loading: productsLoading, searchProducts } = useProducts();
const { categories, fetchCategories } = useCategories();
const { addToCart, fetchCart } = useCart();
const { getCustomer } = useCustomer();

const selectedCategory = ref<string | null>(null);

/**
 * Fetch Storyblok content for the homepage.
 *
 * useAsyncStoryblok('home', ...) fetches the story named "home" from Storyblok.
 * If the story doesn't exist yet (you haven't created it in the dashboard),
 * story will be null and the fallback hero section shows instead.
 *
 * 'draft' = show unpublished content (for development/preview)
 * 'published' = show only published content (for production)
 */
let story: any = null;
try {
    story = await useAsyncStoryblok('home', {
        version: 'draft',
    });
} catch (e) {
    // Storyblok not configured yet — that's fine, fallback will show
    console.log('Storyblok not configured yet, showing fallback hero');
}

// Fetch product data from middleware API
await useAsyncData('home-data', async () => {
    await Promise.all([
        fetchCategories(),
        searchProducts(),
        fetchCart(),
        getCustomer(),
    ]);
    return true;
});

const filterByCategory = async (categoryId: string | null) => {
    selectedCategory.value = categoryId;
    await searchProducts(categoryId ? { categoryId } : {});
};

const handleAddToCart = async (productId: string) => {
    await addToCart(productId);
};

const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
};
</script>
