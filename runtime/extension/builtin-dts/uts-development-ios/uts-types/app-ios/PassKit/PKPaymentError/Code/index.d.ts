export namespace PKPaymentError{
    /**
     * An error code that you provide to indicate problems with address or contact information on an Apple Pay sheet.
     */
    export enum Code{
        unknownError,
        shippingContactInvalidError,
        billingContactInvalidError,
        shippingAddressUnserviceableError,
        couponCodeInvalidError,
        couponCodeExpiredError,
    }
}