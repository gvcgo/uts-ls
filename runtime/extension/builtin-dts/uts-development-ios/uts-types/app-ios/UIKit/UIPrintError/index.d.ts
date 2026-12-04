export * from "./Code"

import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * A structure that contains information about a printing error.
 */
export class UIPrintError{
    _nsError: Foundation.NSError
    /**
     * Creates a printing error.
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The printing error domain.
     */
    static errorDomain: Swift.String
    /**
     * The device doesn’t support printing.
     */
    static notAvailable: UIKit.UIPrintError.Code
    /**
     * UIKit hasn’t assigned a print formatter, page renderer, or printing item to print.
     */
    static noContent: UIKit.UIPrintError.Code
    /**
     * An image is in a format that UIKit doesn’t recognize for printing.
     */
    static unknownImageFormat: UIKit.UIPrintError.Code
    /**
     * An internal error occurred with the print job. 
     */
    static jobFailed: UIKit.UIPrintError.Code
}