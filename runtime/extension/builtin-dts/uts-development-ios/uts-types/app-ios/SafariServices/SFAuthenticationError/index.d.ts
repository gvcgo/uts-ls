export * from "./Code"

import * as Swift from 'Swift';
import * as SafariServices from 'SafariServices';
import * as Foundation from 'Foundation';

/**
 * An authentication error.
 */
export class SFAuthenticationError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static canceledLogin: SafariServices.SFAuthenticationError.Code
}