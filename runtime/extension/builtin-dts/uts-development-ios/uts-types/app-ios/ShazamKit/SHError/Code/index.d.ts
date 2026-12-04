export namespace SHError{
    /**
     * Codes for the errors that Shazam produces.
     */
    export enum Code{
        invalidAudioFormat,
        audioDiscontinuity,
        signatureInvalid,
        signatureDurationInvalid,
        matchAttemptFailed,
        customCatalogInvalid,
        customCatalogInvalidURL,
        mediaLibrarySyncFailed,
        internalError,
    }
}