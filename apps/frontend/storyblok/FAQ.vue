<template>
    <section v-editable="blok" class="section-container py-16">
        <h2 v-if="blok.title" class="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-10">
            {{ blok.title }}
        </h2>
        <div class="max-w-3xl mx-auto space-y-3">
            <div
                v-for="item in blok.items"
                :key="item._uid"
                v-editable="item"
                class="border border-gray-200 rounded-lg overflow-hidden bg-white"
            >
                <button
                    class="w-full flex items-center justify-between p-5 text-left font-medium text-gray-900 hover:bg-gray-50 transition-colors"
                    @click="toggleItem(item._uid)"
                >
                    <span>{{ item.question }}</span>
                    <span class="text-gray-400 text-xl ml-4 flex-shrink-0">{{ openItems.has(item._uid) ? '−' : '+' }}</span>
                </button>
                <div
                    v-show="openItems.has(item._uid)"
                    class="px-5 pb-5 text-gray-600 leading-relaxed text-sm"
                >
                    {{ item.answer }}
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
defineProps<{ blok: any }>();

const openItems = ref(new Set<string>());

const toggleItem = (uid: string) => {
    const next = new Set(openItems.value);
    if (next.has(uid)) {
        next.delete(uid);
    } else {
        next.add(uid);
    }
    openItems.value = next;
};
</script>
