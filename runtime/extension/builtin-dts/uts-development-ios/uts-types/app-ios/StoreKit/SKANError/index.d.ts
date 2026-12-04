export * from "./Code"

import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';
import * as Foundation from 'Foundation';

/**
 * An error that an ad network attribution operation returns.
 */
export class SKANError{
    _nsError: Foundation.NSError
    /**
     * Initializes an error structure with a code and custom data.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A string containing the error domain for SKAdNetwork errors.
     */
    static errorDomain: Swift.String
    /**
     * A required value is missing from a view-through ad impression.
     */
    static impressionMissingRequiredValue: StoreKit.SKANError.Code
    /**
     * Your app attempted to use functionality that isn’t supported in the specified version.
     */
    static unsupported: StoreKit.SKANError.Code
    /**
     * The ad network identifier in the ad impression doesn’t match the value in the information property list.
     */
    static adNetworkIdMissing: StoreKit.SKANError.Code
    /**
     * The source app identifier in the ad impression doesn’t match the app identifier in the source app.
     */
    static mismatchedSourceAppId: StoreKit.SKANError.Code
    /**
     * The system can’t find the ad impression.
     */
    static impressionNotFound: StoreKit.SKANError.Code
    /**
     * The campaign identifier that you provided is invalid.
     */
    static invalidCampaignId: StoreKit.SKANError.Code
    /**
     * The conversion value is invalid.
     */
    static invalidConversionValue: StoreKit.SKANError.Code
    /**
     * The App Store ID of the app displaying the ad is invalid.
     */
    static invalidSourceAppId: StoreKit.SKANError.Code
    /**
     * The App Store ID of the advertised app is invalid.
     */
    static invalidAdvertisedAppId: StoreKit.SKANError.Code
    /**
     * The SKAdNetwork version number is invalid.
     */
    static invalidVersion: StoreKit.SKANError.Code
    /**
     * An unknown error occurred.
     */
    static unknown: StoreKit.SKANError.Code
    static impressionTooShort: StoreKit.SKANError.Code
}