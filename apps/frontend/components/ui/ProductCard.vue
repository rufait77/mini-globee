<template>
    <!--
        PRODUCT CARD — Fixed version
        Removed SfChip (showed checkbox) and SfRating (showed radio buttons).
        Using plain Tailwind for badges and stars instead.
    -->
    <div class="group border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-lg transition-shadow duration-200">
        <!-- Image -->
        <NuxtLink :to="productUrl" class="block overflow-hidden">
            <img
                :src="product.images[0]?.url"
                :alt="product.images[0]?.alt"
                class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
        </NuxtLink>

        <div class="p-4">
            <!-- Region badge (plain span instead of SfChip) -->
            <span class="inline-block bg-primary-50 text-primary-600 text-xs font-semibold px-2 py-0.5 rounded mb-2">
                {{ product.region }}
            </span>

            <!-- Name -->
            <NuxtLink :to="productUrl" class="no-underline">
                <h3 class="text-base font-semibold text-gray-900 group-hover:text-primary transition-colors line-clamp-1">
                    {{ product.name }}
                </h3>
            </NuxtLink>

            <!-- eSIM specs -->
            <div class="flex flex-wrap gap-1.5 mt-2">
                <span class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{{ product.customFields.data }}</span>
                <span class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{{ product.customFields.validity }}</span>
                <span class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{{ product.customFields.speed }}</span>
            </div>

            <!-- Rating (plain stars instead of SfRating) -->
            <div class="flex items-center gap-1 mt-3">
                <div class="flex text-yellow-400 text-sm">
                    <span v-for="i in 5" :key="i">{{ i <= Math.round(product.rating) ? '★' : '☆' }}</span>
                </div>
                <span class="text-xs text-gray-500">({{ product.reviewCount }})</span>
            </div>

            <!-- Price + Add to Cart -->
            <div class="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <div>
                    <span v-if="product.price.special" class="text-sm text-gray-400 line-through mr-1">
                        ${{ product.price.regular.toFixed(2) }}
                    </span>
                    <span class="text-lg font-bold text-primary">
                        ${{ effectivePrice.toFixed(2) }}
                    </span>
                </div>
                <button
                    :disabled="!product.inStock"
                    class="bg-primary hover:bg-primary-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    @click.prevent="$emit('addToCart', product.id)"
                >
                    {{ product.inStock ? 'Add' : 'Sold Out' }}
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types';

const props = defineProps<{
    product: Product;
}>();

defineEmits<{
    addToCart: [productId: string];
}>();

const effectivePrice = computed(() => props.product.price.special ?? props.product.price.regular);
const productUrl = computed(() => `/product/${props.product.slug}/${props.product.id}`);
</script>
