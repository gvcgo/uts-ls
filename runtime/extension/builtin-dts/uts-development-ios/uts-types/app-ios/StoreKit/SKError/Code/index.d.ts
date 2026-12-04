export namespace SKError{
    /**
     * Error codes for StoreKit errors.
     */
    export enum Code{
        unknown,
        clientInvalid,
        paymentCancelled,
        paymentInvalid,
        paymentNotAllowed,
        storeProductNotAvailable,
        cloudServicePermissionDenied,
        cloudServiceNetworkConnectionFailed,
        cloudServiceRevoked,
        privacyAcknowledgementRequired,
        unauthorizedRequestData,
        invalidOfferIdentifier,
        invalidSignature,
        missingOfferParams,
        invalidOfferPrice,
        overlayCancelled,
        overlayInvalidConfiguration,
        overlayTimeout,
        ineligibleForOffer,
        unsupportedPlatform,
        overlayPresentedInBackgroundScene,
    }
}