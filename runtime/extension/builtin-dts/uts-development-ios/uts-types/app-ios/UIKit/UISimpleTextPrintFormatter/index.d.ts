import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that lays out plain text for printing, possibly over multiple pages. 
 */
export class UISimpleTextPrintFormatter extends UIKit.UIPrintFormatter{
    /**
     * Returns a simple-text print formatter initialized with plain text.
     * @paramLabel text
     */
    constructor(text: Swift.String);
    /**
     * Returns a simple-text print formatter initialized with plain text.
     * @paramLabel attributedText
     */
    constructor(attributedText: Foundation.NSAttributedString);
    /**
     * A string of plain text.
     */
    text: Swift.String
    /**
     * A string of attributed text.
     */
    attributedText: Foundation.NSAttributedString
    /**
     * The font of the printed text.
     */
    font: UIKit.UIFont
    /**
     * The color of the printed text.
     */
    color: UIKit.UIColor
    /**
     * The alignment of the printed text.
     */
    textAlignment: UIKit.NSTextAlignment
    /**
     * Returns a simple-text print formatter initialized with plain text.
     */
    constructor();
}