/**
 * useNotification — Toast notification system.
 *
 * GLOBEE EQUIVALENT: composables/useNotification/useNotification.ts
 *
 * Shows temporary toast messages (success, error, warning).
 * Auto-dismisses after 3 seconds (configurable).
 */

export interface Notification {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
}

export const useNotification = () => {
    const notifications = useState<Notification[]>('notifications', () => []);

    const addNotification = (type: Notification['type'], message: string, ttl = 3000) => {
        const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2)}`;
        notifications.value.push({ id, type, message });

        // Auto-remove after TTL
        if (ttl > 0) {
            setTimeout(() => {
                notifications.value = notifications.value.filter((n) => n.id !== id);
            }, ttl);
        }
    };

    const success = (message: string) => addNotification('success', message);
    const error = (message: string) => addNotification('error', message);
    const warning = (message: string) => addNotification('warning', message);
    const info = (message: string) => addNotification('info', message);

    const dismiss = (id: string) => {
        notifications.value = notifications.value.filter((n) => n.id !== id);
    };

    return { notifications, success, error, warning, info, dismiss };
};
