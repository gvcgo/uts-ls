export * from "./Code"

import * as Swift from 'Swift';
import * as iAd from 'iAd';
import * as Foundation from 'Foundation';

/**
 * The group of error codes passed from the attribution response to the completion handler block.
 */
export class ADClientError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A domain for the error.
     */
    static errorDomain: Swift.String
    static unknown: iAd.ADClientError.Code
    /**
     * The user is restricted or has denied tracking for the calling application.
     */
    static trackingRestrictedOrDenied: iAd.ADClientError.Code
    static limitAdTracking: iAd.ADClientError.Code
    /**
     * The downloaded app received a payload lacking enough data to perform an attribution check.
     */
    static missingData: iAd.ADClientError.Code
    /**
     * The response received from the attribution server was corrupt.
     */
    static corruptResponse: iAd.ADClientError.Code
    /**
     * The response received from the attribution server had an HTTP 4xx status code.
     */
    static requestClientError: iAd.ADClientError.Code
    /**
     * The response received from the attribution server had an HTTP 5xx status code.
     */
    static requestServerError: iAd.ADClientError.Code
    /**
     * The communication with the attribution server had a network error.
     */
    static requestNetworkError: iAd.ADClientError.Code
    /**
     * The attribution API was called on an unsupported platform.
     */
    static unsupportedPlatform: iAd.ADClientError.Code
}