export * from "./Code"

import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';
import * as Foundation from 'Foundation';

/**
 * Search query errors returned by Core Spotlight.
 */
export class CSSearchQueryError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static unknown: CoreSpotlight.CSSearchQueryError.Code
    static indexUnreachable: CoreSpotlight.CSSearchQueryError.Code
    static invalidQuery: CoreSpotlight.CSSearchQueryError.Code
    static cancelled: CoreSpotlight.CSSearchQueryError.Code
}