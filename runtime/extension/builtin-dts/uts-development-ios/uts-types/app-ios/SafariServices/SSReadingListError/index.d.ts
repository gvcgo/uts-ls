export * from "./Code"

import * as Swift from 'Swift';
import * as SafariServices from 'SafariServices';
import * as Foundation from 'Foundation';

/**
 * A Safari Reading List error.
 */
export class SSReadingListError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static urlSchemeNotAllowed: SafariServices.SSReadingListError.Code
}