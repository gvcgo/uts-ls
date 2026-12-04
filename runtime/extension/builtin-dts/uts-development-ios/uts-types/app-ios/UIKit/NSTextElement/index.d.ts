import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An abstract base class that represents the smallest units of text layout such as paragraphs or attachments.
 */
export class NSTextElement extends ObjectiveC.NSObject{
    /**
     * Creates a new text element with the content manager you provide.
     * @paramLabel textContentManager
     */
    constructor(textContentManager: UIKit.NSTextContentManager);
    /**
     * The value that represents the current content manager.
     */
    textContentManager: UIKit.NSTextContentManager
    /**
     * A range value that represents the range of the element inside the document.
     */
    elementRange: UIKit.NSTextRange
    /**
     * An array of zero or more child text elements.
     */
    childElements: UIKit.NSTextElement[]
    /**
     * A value that represents the parent element if this text element is a child of an enclosing element.
     */
    parent: UIKit.NSTextElement
    /**
     * A Boolean value that indicates whether this element is in the text layout.
     */
    isRepresentedElement: Swift.Bool
    /**
     * Creates a new text element with the content manager you provide.
     */
    constructor();
}