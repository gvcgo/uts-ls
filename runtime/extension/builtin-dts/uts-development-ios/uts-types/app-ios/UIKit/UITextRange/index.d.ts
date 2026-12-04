import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A range of characters in a text container with a starting index and an ending index in string backing a text-entry object. 
 */
export class UITextRange extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether the range of text represented by the receiver is zero-length.
     */
    isEmpty: Swift.Bool
    /**
     * The start of a range of text.
     */
    start: UIKit.UITextPosition
    /**
     * The end of the range of text.
     */
    end: UIKit.UITextPosition
    constructor();
}