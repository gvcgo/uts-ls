import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that lays out HTML text for a multipage print job.
 */
export class UIMarkupTextPrintFormatter extends UIKit.UIPrintFormatter{
    /**
     * Returns a markup-text print formatter initialized with an HTML string.
     * @paramLabel markupText
     */
    constructor(markupText: Swift.String);
    /**
     * The HTML markup text for the print formatter.
     */
    markupText: Swift.String
    /**
     * Returns a markup-text print formatter initialized with an HTML string.
     */
    constructor();
}