import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Additional details about an error on the Apple Pay sheet.
 */
export class PKPaymentErrorKey{
    /**
     * Create an error key given the raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Payment error key that indicates errors with the contact information.
     */
    static contactFieldUserInfoKey: PassKit.PKPaymentErrorKey
    /**
     * Payment error key that indicates errors with the postal address.
     */
    static postalAddressUserInfoKey: PassKit.PKPaymentErrorKey
}