import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

/**
 * A mutable request to the App Store to process payment for additional functionality offered by your app. 
 */
export class SKMutablePayment extends StoreKit.SKPayment{
    /**
     * A string that associates the transaction with a user account on your service.
     */
    applicationUsername: Swift.String
    /**
     * The details of the discount offer to apply to the payment.
     */
    paymentDiscount: StoreKit.SKPaymentDiscount
    /**
     * A string that identifies a product that can be purchased from within your app.
     */
    productIdentifier: Swift.String
    /**
     * The number of items the user wants to purchase.
     */
    quantity: Swift.Int
    /**
     * Reserved for future use.
     */
    requestData: Foundation.Data
    /**
     * A Boolean value that produces an “ask to buy” flow for this payment in the sandbox.
     */
    simulatesAskToBuyInSandbox: Swift.Bool
    /**
     * @paramLabel product
     */
    constructor(product: StoreKit.SKProduct);
    constructor();
}