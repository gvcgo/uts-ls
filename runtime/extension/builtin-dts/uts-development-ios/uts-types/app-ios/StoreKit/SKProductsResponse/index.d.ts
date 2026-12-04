import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * An App Store response to a request for information about a list of products.
 */
export class SKProductsResponse extends ObjectiveC.NSObject{
    /**
     * A list of products, one product for each valid product identifier provided in the original request.
     */
    products: StoreKit.SKProduct[]
    /**
     * An array of product identifier strings that the App Store doesn’t recognize.
     */
    invalidProductIdentifiers: Swift.String[]
    constructor();
}