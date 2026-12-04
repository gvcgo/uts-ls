import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * An object that can retrieve localized information from the App Store about a specified list of products. 
 */
export class SKProductsRequest extends StoreKit.SKRequest{
    /**
     * Initializes the request with the set of product identifiers.
     * @paramLabel productIdentifiers
     */
    constructor(productIdentifiers: Swift.Set<Swift.String>);
    /**
     * The delegate that receives the response of the app's products request.
     */
    delegate: StoreKit.SKProductsRequestDelegate
    /**
     * Initializes the request with the set of product identifiers.
     */
    constructor();
}