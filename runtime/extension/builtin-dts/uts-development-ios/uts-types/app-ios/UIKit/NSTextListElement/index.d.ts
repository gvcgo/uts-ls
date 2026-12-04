import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A class that represents a text list node.
 */
export class NSTextListElement extends UIKit.NSTextParagraph{
    /**
     * Creates a text list element with the parent, list elements, nesting level, and marker attributes you provide.
     * @paramLabel parent
     * @paramLabel textList
     * @paramLabel contents
     * @paramLabel markerAttributes
     * @paramLabel children
     */
    constructor(parent: UIKit.NSTextListElement, textList: UIKit.NSTextList, contents: Foundation.NSAttributedString, markerAttributes: , children: UIKit.NSTextListElement[]);
    /**
     * Creates a text list element with the parent, list elements, nesting level, and marker attributes you provide.
     * @paramLabel contents
     * @paramLabel markerAttributes
     * @paramLabel textList
     * @paramLabel children
     */
    constructor(contents: Foundation.NSAttributedString, markerAttributes: , textList: UIKit.NSTextList, children: UIKit.NSTextListElement[]);
    /**
     * Creates a text list element with the parent, list elements, nesting level, and marker attributes you provide.
     * @paramLabel children
     * @paramLabel textList
     * @paramLabel nestingLevel
     */
    constructor(children: UIKit.NSTextListElement[], textList: UIKit.NSTextList, nestingLevel: Swift.Int);
    /**
     * The value that represents the text list.
     */
    textList: UIKit.NSTextList
    /**
     * The text list element contents without markers and formatting.
     */
    contents: Foundation.NSAttributedString
    /**
     * A dictionary of attributed string keys and IDs that represent the list’s marker attributes.
     */
    markerAttributes: 
    /**
     * An attributed string that represents the string the framework displays for this element taking into account markers and the indentation level of the list element.
     */
    attributedString: Foundation.NSAttributedString
    /**
     * An array that contains child text elements.
     */
    childElements: UIKit.NSTextListElement[]
    /**
     * A text list element that refers to the enclosing text list element.
     */
    parent: UIKit.NSTextListElement
    /**
     * Creates a text list element with the parent, list elements, nesting level, and marker attributes you provide.
     * @paramLabel textContentManager
     */
    constructor(textContentManager: UIKit.NSTextContentManager);
    /**
     * Creates a text list element with the parent, list elements, nesting level, and marker attributes you provide.
     */
    constructor();
}