export * from "./Code"

import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * A structure that contains information about document browser errors.
 */
export class UIDocumentBrowserError{
    _nsError: Foundation.NSError
    /**
     * Creates a new document browser error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * A string that identifies the error domain.
     */
    static errorDomain: Swift.String
    /**
     * An unspecified error.
     */
    static generic: UIKit.UIDocumentBrowserError.Code
    /**
     * An error indicating that no location exists.
     */
    static noLocationAvailable: UIKit.UIDocumentBrowserError.Code
}