import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Product{
    export namespace SubscriptionInfo{
        export namespace RenewalInfo{
            /**
             * The reasons for subscription expirations.
             */
            export class ExpirationReason{
                rawValue: Swift.Int
                /**
                 * @paramLabel rawValue
                 */
                constructor(rawValue: Swift.Int);
                /**
                 * The subscription expired because the customer voluntarily canceled their subscription.
                 */
                static autoRenewDisabled: StoreKit.Product.SubscriptionInfo.RenewalInfo.ExpirationReason
                /**
                 * The subscription expired because of a billing error.
                 */
                static billingError: StoreKit.Product.SubscriptionInfo.RenewalInfo.ExpirationReason
                /**
                 * The subscription expired because the customer didn’t consent to an auto-renewable subscription price increase that requires customer consent.
                 */
                static didNotConsentToPriceIncrease: StoreKit.Product.SubscriptionInfo.RenewalInfo.ExpirationReason
                /**
                 * The subscription expired because the product was unavailable for purchase at the time of the renewal.
                 */
                static productUnavailable: StoreKit.Product.SubscriptionInfo.RenewalInfo.ExpirationReason
                /**
                 * The subscription expired for an unknown reason.
                 */
                static unknown: StoreKit.Product.SubscriptionInfo.RenewalInfo.ExpirationReason
                localizedDescription: Swift.String
            }
        }
    }
}