export * from "./SubscriptionOffer"
export * from "./PurchaseError"
export * from "./PurchaseResult"
export * from "./PurchaseOption"
export * from "./SubscriptionInfo"
export * from "./SubscriptionPeriod"
export * from "./ProductType"

import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Information about a product configured in App Store Connect.
 */
export class Product{
    /**
     * The raw JSON representation of the product information.
     */
    jsonRepresentation: Foundation.Data
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Swift.String
    /**
     * The in-app purchase product type.
     */
    type: StoreKit.Product.ProductType
    /**
     * The localized display name of the product.
     */
    displayName: Swift.String
    /**
     * The localized description of the product.
     */
    description: Swift.String
    /**
     * The decimal representation of the cost of the product, in local currency.
     */
    price: Foundation.Decimal
    /**
     * The localized string representation of the product price, suitable for display.
     */
    displayPrice: Swift.String
    /**
     * A Boolean value that indicates whether the product is available for family sharing in App Store Connect.
     */
    isFamilyShareable: Swift.Bool
    /**
     * The subscription information for an auto-renewable subscripton.
     */
    subscription: StoreKit.Product.SubscriptionInfo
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
    /**
     * Initiates a purchase for the product with the App Store.
     * @paramLabel options
     */
    purchase(options: Swift.Set<StoreKit.Product.PurchaseOption>): StoreKit.Product.PurchaseResult;
    /**
     * @paramLabel for
     */
    static products<Identifiers>(_for: Identifiers): StoreKit.Product[];
    /**
     * The most recent transaction for this product.
     */
    latestTransaction: StoreKit.VerificationResult<StoreKit.Transaction>
    /**
     * The transaction that entitles the user to this product.
     */
    currentEntitlement: StoreKit.VerificationResult<StoreKit.Transaction>
    priceFormatStyle: Foundation.Decimal.FormatStyle.Currency
    subscriptionPeriodFormatStyle: Foundation.Date.ComponentsFormatStyle
    subscriptionPeriodUnitFormatStyle: StoreKit.Product.SubscriptionPeriod.Unit.FormatStyle
}