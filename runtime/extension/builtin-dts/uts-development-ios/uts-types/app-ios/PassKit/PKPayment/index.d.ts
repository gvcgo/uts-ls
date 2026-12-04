import * as ObjectiveC from 'ObjectiveC';
import * as AddressBook from 'AddressBook';
import * as PassKit from 'PassKit';

/**
 * Represents the result of authorizing a payment request and contains payment information, encrypted in the payment token.
 */
export class PKPayment extends ObjectiveC.NSObject{
    /**
     * The encrypted payment information.
     */
    token: PassKit.PKPaymentToken
    /**
     * The user-selected billing address for this transaction.
     */
    billingContact: PassKit.PKContact
    /**
     * The user-selected billing address for this transaction.
     */
    billingAddress: AddressBook.ABRecord
    /**
     * The user-selected shipping address for this transaction.
     */
    shippingContact: PassKit.PKContact
    /**
     * The user-selected shipping address for this transaction.
     */
    shippingAddress: AddressBook.ABRecord
    /**
     * The user-selected shipping method for this transaction.
     */
    shippingMethod: PassKit.PKShippingMethod
    constructor();
}