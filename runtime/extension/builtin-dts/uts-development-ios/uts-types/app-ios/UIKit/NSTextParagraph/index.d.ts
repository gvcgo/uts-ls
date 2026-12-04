import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A class that represents a single paragraph backed by an attributed string as the contents.
 */
export class NSTextParagraph extends UIKit.NSTextElement{
    /**
     * Creates a new paragraph with the attributed string you provide.
     * @paramLabel attributedString
     */
    constructor(attributedString: Foundation.NSAttributedString);
    /**
     * Returns the source attributed string.
     */
    attributedString: Foundation.NSAttributedString
    /**
     * Returns the range of the paragraph in the attributed string.
     */
    paragraphContentRange: UIKit.NSTextRange
    /**
     * Returns the range of the paragraph separator in the attributed string.
     */
    paragraphSeparatorRange: UIKit.NSTextRange
    /**
     * Creates a new paragraph with the attributed string you provide.
     * @paramLabel textContentManager
     */
    constructor(textContentManager: UIKit.NSTextContentManager);
    /**
     * Creates a new paragraph with the attributed string you provide.
     */
    constructor();
}