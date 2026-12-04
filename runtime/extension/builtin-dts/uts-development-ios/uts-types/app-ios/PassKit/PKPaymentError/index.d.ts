export * from "./Code"

import * as Swift from 'Swift';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';

/**
 * An error type that you create to indicate problems with address or contact information on an Apple Pay sheet.
 */
export class PKPaymentError{
    _nsError: Foundation.NSError
    /**
     * Creates a payment error object of the specified type with the specified user information.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The error domain for this error.
     */
    static errorDomain: Swift.String
    /**
     * The error code for an unknown error.
     */
    static unknownError: PassKit.PKPaymentError.Code
    /**
     * The error code to indicate an invalid shipping address, email, phone, or name.
     */
    static shippingContactInvalidError: PassKit.PKPaymentError.Code
    /**
     * The error code to indicate an invalid billing address or billing name.
     */
    static billingContactInvalidError: PassKit.PKPaymentError.Code
    /**
     * The error code for an unserviceable shipping address.
     */
    static shippingAddressUnserviceableError: PassKit.PKPaymentError.Code
    /**
     * The error code that indicates an invalid coupon.
     */
    static couponCodeInvalidError: PassKit.PKPaymentError.Code
    /**
     * The error code that indicates an expired coupon.
     */
    static couponCodeExpiredError: PassKit.PKPaymentError.Code
}