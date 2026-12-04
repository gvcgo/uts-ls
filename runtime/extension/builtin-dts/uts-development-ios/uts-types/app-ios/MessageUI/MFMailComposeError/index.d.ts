export * from "./Code"

import * as Swift from 'Swift';
import * as MessageUI from 'MessageUI';
import * as Foundation from 'Foundation';

/**
 * Mail composition errors.
 */
export class MFMailComposeError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The domain for errors related to mail composition.
     */
    static errorDomain: Swift.String
    /**
     * An error occurred while trying to save the email message to the drafts folder.
     */
    static saveFailed: MessageUI.MFMailComposeError.Code
    /**
     * An error occurred while trying to queue or send the email message.
     */
    static sendFailed: MessageUI.MFMailComposeError.Code
}