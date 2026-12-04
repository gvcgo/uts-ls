import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A scrollable, multiline text region.
 */
export class UITextView extends UIKit.UIScrollView{
    /**
     * The text view’s delegate.
     */
    delegate: UIKit.UITextViewDelegate
    /**
     * The text that the text view displays.
     */
    text: Swift.String
    /**
     * The font of the text. 
     */
    font: UIKit.UIFont
    /**
     * The color of the text.
     */
    textColor: UIKit.UIColor
    /**
     * The technique for aligning the text.
     */
    textAlignment: UIKit.NSTextAlignment
    /**
     * The current selection range of the text view.
     */
    selectedRange: Foundation._NSRange
    /**
     * A Boolean value that indicates whether the text view is editable.
     */
    isEditable: Swift.Bool
    /**
     * A Boolean value that indicates whether the text view is selectable.
     */
    isSelectable: Swift.Bool
    /**
     * The types of data that convert to tappable URLs in the text view.
     */
    dataDetectorTypes: UIKit.UIDataDetectorTypes
    /**
     * A Boolean value that indicates whether the text view allows the user to edit style information. 
     */
    allowsEditingTextAttributes: Swift.Bool
    /**
     * The styled text that the text view displays.
     */
    attributedText: Foundation.NSAttributedString
    /**
     * The attributes to apply to new text that the user enters.
     */
    typingAttributes: 
    /**
     * Scrolls the text view until the text in the specified range is visible.
     * @paramLabel _
     */
    scrollRangeToVisible(param1: Foundation._NSRange): void;
    /**
     * The custom input view to display when the text view becomes the first responder. 
     */
    inputView: UIKit.UIView
    /**
     * The custom accessory view to display when the text view becomes the first responder.
     */
    inputAccessoryView: UIKit.UIView
    /**
     * A Boolean value that indicates whether inserting text replaces the previous contents.
     */
    clearsOnInsertion: Swift.Bool
    /**
     * Creates a text view from data in an unarchiver.
     * @paramLabel frame
     * @paramLabel textContainer
     */
    constructor(frame: CoreFoundation.CGRect, textContainer: UIKit.NSTextContainer);
    /**
     * Creates a text view from data in an unarchiver.
     * @paramLabel usingTextLayoutManager
     */
    constructor(usingTextLayoutManager: Swift.Bool);
    /**
     * Creates a text view from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The text container object that defines the area where text displays in the text view.
     */
    textContainer: UIKit.NSTextContainer
    /**
     * The inset of the text container's layout area within the text view's content area.
     */
    textContainerInset: UIKit.UIEdgeInsets
    /**
     * The text layout manager that lays out text for the text view’s text container.
     */
    textLayoutManager: UIKit.NSTextLayoutManager
    /**
     * The layout manager that lays out text for the text view’s text container.
     */
    layoutManager: UIKit.NSLayoutManager
    /**
     * The text storage object holding the text that displays in the text view.
     */
    textStorage: UIKit.NSTextStorage
    /**
     * The attributes to apply to links.
     */
    linkTextAttributes: 
    /**
     * A Boolean value that determines the rendering scale of the text.
     */
    usesStandardTextScaling: Swift.Bool
    /**
     * The text view’s built-in find interaction.
     */
    findInteraction: UIKit.UIFindInteraction
    /**
     * A Boolean value that enables a text view’s built-in find interaction.
     */
    isFindInteractionEnabled: Swift.Bool
    /**
     * Creates a text view from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a text view from data in an unarchiver.
     */
    constructor();
    /**
     * A notification that alerts observers when an editing session begins in a text view. 
     */
    static textDidBeginEditingNotification: Foundation.NSNotification.Name
    /**
     * A notification that alerts observers when the text in a text view changes. 
     */
    static textDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A notification that alerts observers when the editing session ends for a text view. 
     */
    static textDidEndEditingNotification: Foundation.NSNotification.Name
    interactionState: any
}