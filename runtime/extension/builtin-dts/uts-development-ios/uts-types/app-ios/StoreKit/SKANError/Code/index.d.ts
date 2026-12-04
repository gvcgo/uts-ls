export namespace SKANError{
    /**
     * Constants that indicate the type of error for an ad network attribution operation.
     */
    export enum Code{
        impressionMissingRequiredValue,
        unsupported,
        adNetworkIdMissing,
        mismatchedSourceAppId,
        impressionNotFound,
        invalidCampaignId,
        invalidConversionValue,
        invalidSourceAppId,
        invalidAdvertisedAppId,
        invalidVersion,
        unknown,
        impressionTooShort,
    }
}