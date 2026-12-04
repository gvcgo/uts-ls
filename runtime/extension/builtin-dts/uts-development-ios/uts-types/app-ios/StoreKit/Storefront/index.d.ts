export * from "./Storefronts"

import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

/**
 * The region and unique identifier of the App Store storefront for the device.
 */
export class Storefront{
    /**
     * The three-letter code that represents the country or region associated with the App Store storefront.
     */
    countryCode: Swift.String
    /**
     * The stable identity of the entity associated with this instance.
     */
    id: Swift.String
    /**
     * The current App Store storefront for product purchases.
     */
    static current: StoreKit.Storefront
    /**
     * The asynchronous sequence that emits storefront information when the system updates the storefront.
     */
    static updates: StoreKit.Storefront.Storefronts
}