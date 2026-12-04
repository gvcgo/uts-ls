export * from "./Code"

import * as Swift from 'Swift';
import * as SafariServices from 'SafariServices';
import * as Foundation from 'Foundation';

/**
 * A content blocker or Safari app extension error.
 */
export class SFError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static noExtensionFound: SafariServices.SFError.Code
    static noAttachmentFound: SafariServices.SFError.Code
    static loadingInterrupted: SafariServices.SFError.Code
}