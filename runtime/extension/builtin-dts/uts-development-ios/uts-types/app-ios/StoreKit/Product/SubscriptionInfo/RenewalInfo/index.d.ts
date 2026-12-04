export * from "./PriceIncreaseStatus"
export * from "./ExpirationReason"

import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Product{
    export namespace SubscriptionInfo{
        /**
         * The renewal information for an auto-renewable subscription.
         */
        export class RenewalInfo{
            /**
             * The raw JSON representation of the subscription renewal information.
             */
            jsonRepresentation: Foundation.Data
            /**
             * The transaction identifier of the original purchase.
             */
            originalTransactionID: Swift.UInt64
            /**
             * The subscription product ID that the customer is subscribed to.
             */
            currentProductID: Swift.String
            /**
             * A Boolean value that indicates whether the subscription will automatically renew in the next period.
             */
            willAutoRenew: Swift.Bool
            /**
             * The product ID of the subscription that will automatically renew.
             */
            autoRenewPreference: Swift.String
            /**
             * The reason the subscription expired.
             */
            expirationReason: StoreKit.Product.SubscriptionInfo.RenewalInfo.ExpirationReason
            /**
             * The status that indicates whether the auto-renewable subscription is subject to a price increase.
             */
            priceIncreaseStatus: StoreKit.Product.SubscriptionInfo.RenewalInfo.PriceIncreaseStatus
            isInBillingRetry: Swift.Bool
            gracePeriodExpirationDate: Foundation.Date
            /**
             * A string that identifies an offer applied to the next subscription period.
             */
            offerID: Swift.String
            /**
             * The subscription offer type for the next subscription period.
             */
            offerType: StoreKit.Transaction.OfferType
            /**
             * The server environment that signs the renewal information for an auto-renewable subscription.
             */
            environment: StoreKit.AppStore.Environment
            environmentStringRepresentation: Swift.String
            /**
             * The earliest start date of a subscription in a series of auto-renewable subscription purchases that ignores all lapses of paid service shorter than 60 days.
             */
            recentSubscriptionStartDate: Foundation.Date
            /**
             * The device verification value to use to verify whether the renewal information belongs to the device.
             */
            deviceVerification: Foundation.Data
            /**
             * The UUID to use to compute the device verification value.
             */
            deviceVerificationNonce: Foundation.UUID
            /**
             * The date that the App Store signed the JWS renewal information.
             */
            signedDate: Foundation.Date
            /**
             * Hashes the essential components of this value by feeding them into the given hasher.
             * @paramLabel into
             */
            hash(into: Swift.Hasher): void;
            /**
             * The hash value.
             */
            hashValue: Swift.Int
            debugDescription: Swift.String
        }
    }
}