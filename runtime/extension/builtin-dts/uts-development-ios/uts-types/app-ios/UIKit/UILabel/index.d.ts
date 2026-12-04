import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A view that displays one or more lines of informational text.
 */
export class UILabel extends UIKit.UIView{
    /**
     * The text that the label displays.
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
     * The shadow color of the text.
     */
    shadowColor: UIKit.UIColor
    /**
     * The shadow offset, in points, for the text.
     */
    shadowOffset: CoreFoundation.CGSize
    /**
     * The technique for aligning the text.
     */
    textAlignment: UIKit.NSTextAlignment
    /**
     * The technique for wrapping and truncating the label’s text.
     */
    lineBreakMode: UIKit.NSLineBreakMode
    /**
     * The styled text that the label displays.
     */
    attributedText: Foundation.NSAttributedString
    /**
     * The highlight color for the label’s text.
     */
    highlightedTextColor: UIKit.UIColor
    /**
     * A Boolean value that determines whether the label draws its text with a highlight.
     */
    isHighlighted: Swift.Bool
    /**
     * A Boolean value that determines whether the system ignores and removes user events for this label from the event queue.
     */
    isUserInteractionEnabled: Swift.Bool
    /**
     * A Boolean value that determines whether the label draws its text in an enabled state.
     */
    isEnabled: Swift.Bool
    /**
     * The maximum number of lines for rendering text.
     */
    numberOfLines: Swift.Int
    /**
     * A Boolean value that determines whether the label reduces the text’s font size to fit the title string into the label’s bounding rectangle.
     */
    adjustsFontSizeToFitWidth: Swift.Bool
    /**
     * An option that controls whether the text’s baseline remains fixed when text needs to shrink to fit in the label.
     */
    baselineAdjustment: UIKit.UIBaselineAdjustment
    /**
     * The minimum scale factor for the label’s text.
     */
    minimumScaleFactor: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether the label tightens text before truncating.
     */
    allowsDefaultTighteningForTruncation: Swift.Bool
    /**
     * The strategy that the system uses to break lines when laying out multiple lines of text.
     */
    lineBreakStrategy: UIKit.NSParagraphStyle.LineBreakStrategy
    /**
     * Returns the drawing rectangle for the label’s text.
     * @paramLabel forBounds
     * @paramLabel limitedToNumberOfLines
     */
    textRect(forBounds: CoreFoundation.CGRect, limitedToNumberOfLines: Swift.Int): CoreFoundation.CGRect;
    /**
     * Draws the label’s text, or its shadow, in the specified rectangle.
     * @paramLabel in
     */
    drawText(_in: CoreFoundation.CGRect): void;
    /**
     * The preferred maximum width, in points, for a multiline label.
     */
    preferredMaxLayoutWidth: CoreGraphics.CGFloat
    /**
     * A Boolean value that determines whether the full text of the label displays when the pointer hovers over the truncated text.
     */
    showsExpansionTextWhenTruncated: Swift.Bool
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}