export * from "./PeriodUnit"

import * as ObjectiveC from 'ObjectiveC';
import * as StoreKit from 'StoreKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * Information about a product previously registered in App Store Connect.
 */
export class SKProduct extends ObjectiveC.NSObject{
    /**
     * A description of the product.
     */
    localizedDescription: Swift.String
    /**
     * The name of the product.
     */
    localizedTitle: Swift.String
    /**
     * The cost of the product in the local currency.
     */
    price: Foundation.NSDecimalNumber
    /**
     * The locale used to format the price of the product.
     */
    priceLocale: Foundation.Locale
    /**
     * The string that identifies the product to the Apple App Store.
     */
    productIdentifier: Swift.String
    /**
     * A Boolean value that indicates whether the App Store has downloadable content for this product.
     */
    isDownloadable: Swift.Bool
    /**
     * A Boolean value that indicates whether the product is available for family sharing in App Store Connect.
     */
    isFamilyShareable: Swift.Bool
    /**
     * The lengths of the downloadable files available for this product.
     */
    downloadContentLengths: Foundation.NSNumber[]
    /**
     * A string that identifies the version of the content.
     */
    contentVersion: Swift.String
    /**
     * A string that identifies which version of the content is available for download.
     */
    downloadContentVersion: Swift.String
    /**
     * The period details for products that are subscriptions.
     */
    subscriptionPeriod: StoreKit.SKProductSubscriptionPeriod
    /**
     * The object containing introductory price information for the product.
     */
    introductoryPrice: StoreKit.SKProductDiscount
    /**
     * The identifier of the subscription group to which the subscription belongs.
     */
    subscriptionGroupIdentifier: Swift.String
    /**
     * An array of subscription offers available for the auto-renewable subscription.
     */
    discounts: StoreKit.SKProductDiscount[]
    constructor();
}