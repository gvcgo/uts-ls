export namespace Product{
    /**
     * Error information for product purchase errors.
     */
    export enum PurchaseError{
        invalidQuantity,
        productUnavailable,
        purchaseNotAllowed,
        ineligibleForOffer,
        invalidOfferIdentifier,
        invalidOfferPrice,
        invalidOfferSignature,
        missingOfferParameters,
    }
}