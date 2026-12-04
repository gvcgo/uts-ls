import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * An encapsulation of information about a selected range of text in a document.  
 */
export class UITextSelectionRect extends ObjectiveC.NSObject{
    /**
     * The rectangle that encloses the text selection rectangle’s text range.
     */
    rect: CoreFoundation.CGRect
    /**
     * The writing direction of text in the text selection rectangle’s text range.
     */
    writingDirection: UIKit.NSWritingDirection
    /**
     * A Boolean value that indicates whether the rectangle contains the start of the selection.
     */
    containsStart: Swift.Bool
    /**
     * A Boolean value that indicates whether the rectangle contains the end of the selection.
     */
    containsEnd: Swift.Bool
    /**
     * A Boolean value that indicates whether the text is vertical.
     */
    isVertical: Swift.Bool
    constructor();
}