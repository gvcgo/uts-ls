export namespace Product{
    export namespace SubscriptionInfo{
        export namespace RenewalInfo{
            /**
             * Status values that indicate whether an auto-renewable subscription is subject to a price increase.
             */
            export enum PriceIncreaseStatus{
                noIncreasePending,
                pending,
                agreed,
            }
        }
    }
}