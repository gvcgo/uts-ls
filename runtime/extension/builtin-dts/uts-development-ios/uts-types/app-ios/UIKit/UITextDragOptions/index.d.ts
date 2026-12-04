import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A set of options that determine the behavior of a draggable text view.
 */
export class UITextDragOptions{
    /**
     * Creates a text-drag options structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * Strips the foreground and background colors for a system-provided text drag preview.
     */
    static stripTextColorFromPreviews: UIKit.UITextDragOptions
}