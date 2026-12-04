import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * A request to the App Store to process payment for additional functionality offered by your app.
 */
export class SKPayment extends ObjectiveC.NSObject{
    /**
     * Returns a new payment for the specified product.
     * @paramLabel product
     */
    constructor(product: StoreKit.SKProduct);
    /**
     * A string used to identify a product that can be purchased from within your app.
     */
    productIdentifier: Swift.String
    /**
     * Reserved for future use.
     */
    requestData: Foundation.Data
    /**
     * The number of items the user wants to purchase.
     */
    quantity: Swift.Int
    /**
     * A string that associates the transaction with a user account on your service.
     */
    applicationUsername: Swift.String
    /**
     * A Boolean value that produces an "ask to buy" flow for this payment in the sandbox.
     */
    simulatesAskToBuyInSandbox: Swift.Bool
    /**
     * The details of the discount offer to apply to the payment.
     */
    paymentDiscount: StoreKit.SKPaymentDiscount
    /**
     * Returns a new payment for the specified product.
     */
    constructor();
}