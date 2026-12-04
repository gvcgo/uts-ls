/**
 * General success and failure status for payment authorization.
 */
export enum PKPaymentAuthorizationStatus{
    success,
    failure,
    invalidBillingPostalAddress,
    invalidShippingPostalAddress,
    invalidShippingContact,
    pinRequired,
    pinIncorrect,
    pinLockout,
}