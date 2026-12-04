export namespace SRDeviceUsageReport{
    export namespace NotificationUsage{
        /**
         * The ways that a user interacts with notifications.
         */
        export enum Event{
            unknown,
            received,
            defaultAction,
            supplementaryAction,
            clear,
            notificationCenterClearAll,
            removed,
            hide,
            longLook,
            silence,
            appLaunch,
            expired,
            bannerPulldown,
            tapCoalesce,
            deduped,
            deviceActivated,
            deviceUnlocked,
        }
    }
}