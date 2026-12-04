export * from "./Code"

import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';
import * as Foundation from 'Foundation';

/**
 * StoreKit error descriptions, codes, and domain.
 */
export class SKError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * Gets the error domain that identifies an error as a StoreKit error.
     */
    static errorDomain: Swift.String
    /**
     * Error code indicating that an unknown or unexpected error occurred.
     */
    static unknown: StoreKit.SKError.Code
    /**
     * Error code indicating that the client is not allowed to perform the attempted action.
     */
    static clientInvalid: StoreKit.SKError.Code
    /**
     * Error code indicating that the user canceled a payment request.
     */
    static paymentCancelled: StoreKit.SKError.Code
    /**
     * Error code indicating that one of the payment parameters was not recognized by the App Store.
     */
    static paymentInvalid: StoreKit.SKError.Code
    /**
     * Error code indicating that the user is not allowed to authorize payments.
     */
    static paymentNotAllowed: StoreKit.SKError.Code
    /**
     * Error code indicating that the requested product is not available in the store.
     */
    static storeProductNotAvailable: StoreKit.SKError.Code
    /**
     * Error code indicating that the user has not allowed access to Cloud service information.
     */
    static cloudServicePermissionDenied: StoreKit.SKError.Code
    /**
     * Error code indicating that the device could not connect to the network.
     */
    static cloudServiceNetworkConnectionFailed: StoreKit.SKError.Code
    /**
     * Error code indicating that the user has revoked permission to use this cloud service.
     */
    static cloudServiceRevoked: StoreKit.SKError.Code
    /**
     * Error code indicating that the user has not yet acknowledged Apple’s privacy policy for Apple Music.
     */
    static privacyAcknowledgementRequired: StoreKit.SKError.Code
    /**
     * Error code indicating that the app is attempting to use a property for which it does not have the required entitlement.
     */
    static unauthorizedRequestData: StoreKit.SKError.Code
    /**
     * Error code indicating that the offer identifier cannot be found or is not active.
     */
    static invalidOfferIdentifier: StoreKit.SKError.Code
    /**
     * Error code indicating that the signature in a payment discount is not valid.
     */
    static invalidSignature: StoreKit.SKError.Code
    /**
     * Error code indicating that parameters are missing in a payment discount.
     */
    static missingOfferParams: StoreKit.SKError.Code
    /**
     * Error code indicating that the price you specified in App Store Connect is no longer valid.
     */
    static invalidOfferPrice: StoreKit.SKError.Code
    /**
     * An error code that indicates the cancellation of an overlay.
     */
    static overlayCancelled: StoreKit.SKError.Code
    /**
     * An error code that indicates the overlay’s configuration is invalid.
     */
    static overlayInvalidConfiguration: StoreKit.SKError.Code
    /**
     * An error code that indicates the timing out of an overlay.
     */
    static overlayTimeout: StoreKit.SKError.Code
    /**
     * An error code that indicates the user is ineligible for the subscription offer.
     */
    static ineligibleForOffer: StoreKit.SKError.Code
    /**
     * An error code that indicates the current platform doesn’t support overlays.
     */
    static unsupportedPlatform: StoreKit.SKError.Code
    static overlayPresentedInBackgroundScene: StoreKit.SKError.Code
}