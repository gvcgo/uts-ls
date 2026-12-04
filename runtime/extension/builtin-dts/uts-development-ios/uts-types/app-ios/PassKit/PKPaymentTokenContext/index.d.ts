import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A class that defines the context for a single payment token in a payment request for multimerchant payments.
 */
export class PKPaymentTokenContext extends ObjectiveC.NSObject{
    /**
     * The Apply Pay merchant identifier.
     */
    merchantIdentifier: Swift.String
    /**
     * An external identifier for the merchant.
     */
    externalIdentifier: Swift.String
    /**
     * The merchant’s display name that the Apple Pay server associates with the payment token.
     */
    merchantName: Swift.String
    /**
     * The merchant’s top-level domain that the Apple Pay server associates with the payment token.
     */
    merchantDomain: Swift.String
    /**
     * The amount to authorize for the payment token.
     */
    amount: Foundation.NSDecimalNumber
    /**
     * Create a payment token context for a single merchant.
     * @paramLabel merchantIdentifier
     * @paramLabel externalIdentifier
     * @paramLabel merchantName
     * @paramLabel merchantDomain
     * @paramLabel amount
     */
    constructor(merchantIdentifier: Swift.String, externalIdentifier: Swift.String, merchantName: Swift.String, merchantDomain: Swift.String, amount: Foundation.NSDecimalNumber);
}