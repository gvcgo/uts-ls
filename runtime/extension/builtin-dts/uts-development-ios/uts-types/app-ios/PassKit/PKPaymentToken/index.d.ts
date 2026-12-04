import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Contains the user’s payment credentials.
 */
export class PKPaymentToken extends ObjectiveC.NSObject{
    /**
     * Information about the card used in the transaction.
     */
    paymentMethod: PassKit.PKPaymentMethod
    /**
     * A description of the payment card that the user selected to fund the transaction.
     */
    paymentInstrumentName: Swift.String
    /**
     * The payment network for the card that funds this transaction.
     */
    paymentNetwork: Swift.String
    /**
     * A unique identifier for this payment.
     */
    transactionIdentifier: Swift.String
    /**
     * The payment data as a UTF-8 encoded serialization of a JSON dictionary.
     */
    paymentData: Foundation.Data
    constructor();
}