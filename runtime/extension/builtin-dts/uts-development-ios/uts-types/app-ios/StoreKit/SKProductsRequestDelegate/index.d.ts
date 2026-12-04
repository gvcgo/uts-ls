import * as StoreKit from 'StoreKit';

/**
 * A set of methods the delegate implements so it receives the product information your app requests.
 */
export interface SKProductsRequestDelegate<SKProductsRequestDelegate> extends SKRequestDelegate, NSObjectProtocol{
    /**
     * Accepts the App Store response that contains the app-requested product information.
     * @paramLabel _
     * @paramLabel didReceive
     */
    productsRequest<SKProductsRequestDelegate>(param1: StoreKit.SKProductsRequest, didReceive: StoreKit.SKProductsResponse): void;
}