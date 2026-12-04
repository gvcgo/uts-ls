import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * The signed discount applied to a payment.
 */
export class SKPaymentDiscount extends ObjectiveC.NSObject{
    /**
     * Initializes the payment discount with a signature and the parameters used by the signature.
     * @paramLabel identifier
     * @paramLabel keyIdentifier
     * @paramLabel nonce
     * @paramLabel signature
     * @paramLabel timestamp
     */
    constructor(identifier: Swift.String, keyIdentifier: Swift.String, nonce: Foundation.UUID, signature: Swift.String, timestamp: Foundation.NSNumber);
    /**
     * A string used to uniquely identify a discount offer for a product.
     */
    identifier: Swift.String
    /**
     * A string that identifies the key used to generate the signature.
     */
    keyIdentifier: Swift.String
    /**
     * A universally unique ID (UUID) value that you define.
     */
    nonce: Foundation.UUID
    /**
     * A string representing the properties of a specific promotional offer, cryptographically signed.
     */
    signature: Swift.String
    /**
     * The date and time of the signature's creation in milliseconds, formatted in Unix epoch time.
     */
    timestamp: Foundation.NSNumber
    /**
     * Initializes the payment discount with a signature and the parameters used by the signature.
     */
    constructor();
}