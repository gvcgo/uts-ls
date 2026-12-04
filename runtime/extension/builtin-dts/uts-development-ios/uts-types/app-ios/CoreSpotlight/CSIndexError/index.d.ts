export * from "./Code"

import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';
import * as Foundation from 'Foundation';

/**
 * Index errors returned by Core Spotlight.
 */
export class CSIndexError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static unknownError: CoreSpotlight.CSIndexError.Code
    static indexUnavailableError: CoreSpotlight.CSIndexError.Code
    static invalidItemError: CoreSpotlight.CSIndexError.Code
    static invalidClientStateError: CoreSpotlight.CSIndexError.Code
    static remoteConnectionError: CoreSpotlight.CSIndexError.Code
    static quotaExceeded: CoreSpotlight.CSIndexError.Code
    static indexingUnsupported: CoreSpotlight.CSIndexError.Code
}