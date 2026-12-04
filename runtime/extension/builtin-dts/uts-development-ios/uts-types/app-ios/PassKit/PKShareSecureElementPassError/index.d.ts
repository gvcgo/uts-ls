export * from "./Code"

import * as Swift from 'Swift';
import * as PassKit from 'PassKit';
import * as Foundation from 'Foundation';

export class PKShareSecureElementPassError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static unknownError: PassKit.PKShareSecureElementPassError.Code
    static setupError: PassKit.PKShareSecureElementPassError.Code
}