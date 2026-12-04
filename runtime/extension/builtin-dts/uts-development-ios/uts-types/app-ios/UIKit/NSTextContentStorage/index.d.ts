import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A concrete subclass of the text content manager that provides support for attributed strings that you use as a backing store.
 */
export class NSTextContentStorage extends UIKit.NSTextContentManager{
    /**
     * The delegate for the content storage object.
     */
    delegate: UIKit.NSTextContentStorageDelegate
    /**
     * The contents of a document.
     */
    attributedString: Foundation.NSAttributedString
    /**
     * Returns a new attributed string for the text element.
     * @paramLabel for
     */
    attributedString(_for: UIKit.NSTextElement): Foundation.NSAttributedString;
    /**
     * Returns the text element corresponding to object’s attributed string.
     * @paramLabel for
     */
    textElement(_for: Foundation.NSAttributedString): UIKit.NSTextElement;
    /**
     * Returns a new text location from an existing location and offset you provide.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    location(param1: UIKit.NSTextLocation, offsetBy: Swift.Int): UIKit.NSTextLocation;
    /**
     * Returns the offset between the two specified locations.
     * @paramLabel from
     * @paramLabel to
     */
    offset(from: UIKit.NSTextLocation, to: UIKit.NSTextLocation): Swift.Int;
    /**
     * Returns the text range, if any, in the backing store that required manual adjustment after editing.
     * @paramLabel from
     * @paramLabel forEditingTextSelection
     */
    adjustedRange(from: UIKit.NSTextRange, forEditingTextSelection: Swift.Bool): UIKit.NSTextRange;
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}