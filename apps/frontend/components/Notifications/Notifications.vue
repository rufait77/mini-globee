<template>
    <!--
        NOTIFICATION TOASTS
        GLOBEE EQUIVALENT: components/Notifications/Notifications.vue

        Shows in top-right corner. Auto-dismisses after 3 seconds.
    -->
    <Teleport to="body">
        <div class="fixed top-20 right-4 z-[100] space-y-2 w-80">
            <TransitionGroup name="notif">
                <div
                    v-for="notif in notifications"
                    :key="notif.id"
                    class="rounded-lg shadow-lg p-4 flex items-start gap-3 cursor-pointer"
                    :class="bgClass(notif.type)"
                    @click="dismiss(notif.id)"
                >
                    <span class="text-lg flex-shrink-0">{{ icon(notif.type) }}</span>
                    <p class="text-sm flex-1">{{ notif.message }}</p>
                    <button class="opacity-60 hover:opacity-100 text-sm flex-shrink-0">✕</button>
                </div>
            </TransitionGroup>
        </div>
    </Teleport>
</template>

<script setup lang="ts">
import type { Notification } from '~/composables/useNotification';

const { notifications, dismiss } = useNotification();

const bgClass = (type: Notification['type']) => ({
    success: 'bg-green-50 text-green-800 border border-green-200',
    error: 'bg-red-50 text-red-800 border border-red-200',
    warning: 'bg-yellow-50 text-yellow-800 border border-yellow-200',
    info: 'bg-blue-50 text-blue-800 border border-blue-200',
}[type]);

const icon = (type: Notification['type']) => ({
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
}[type]);
</script>

<style scoped>
.notif-enter-active { transition: all 0.3s ease; }
.notif-leave-active { transition: all 0.2s ease; }
.notif-enter-from { opacity: 0; transform: translateX(100%); }
.notif-leave-to { opacity: 0; transform: translateX(100%); }
</style>
