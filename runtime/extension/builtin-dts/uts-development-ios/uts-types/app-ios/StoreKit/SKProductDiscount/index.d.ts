export * from "./Type"
export * from "./PaymentMode"

import * as ObjectiveC from 'ObjectiveC';
import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The details of an introductory offer or a promotional offer for an auto-renewable subscription.
 */
export class SKProductDiscount extends ObjectiveC.NSObject{
    /**
     * The discount price of the product in the local currency.
     */
    price: Foundation.NSDecimalNumber
    /**
     * The locale used to format the discount price of the product.
     */
    priceLocale: Foundation.Locale
    /**
     * A string used to uniquely identify a discount offer for a product.
     */
    identifier: Swift.String
    /**
     * An object that defines the period for the product discount.
     */
    subscriptionPeriod: StoreKit.SKProductSubscriptionPeriod
    /**
     * An integer that indicates the number of periods the product discount is available.
     */
    numberOfPeriods: Swift.Int
    /**
     * The payment mode for this product discount.
     */
    paymentMode: StoreKit.SKProductDiscount.PaymentMode
    /**
     * The type of discount offer.
     */
    type: StoreKit.SKProductDiscount.
    constructor();
}