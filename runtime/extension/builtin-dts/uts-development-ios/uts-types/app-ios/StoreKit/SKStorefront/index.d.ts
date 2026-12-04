import * as ObjectiveC from 'ObjectiveC';
import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

/**
 * An object containing the location and unique identifier of an Apple App Store storefront.
 */
export class SKStorefront extends ObjectiveC.NSObject{
    /**
     * The three-letter code representing the country or region associated with the App Store storefront.
     */
    countryCode: Swift.String
    /**
     * A value defined by Apple that uniquely identifies an App Store storefront.
     */
    identifier: Swift.String
    constructor();
}