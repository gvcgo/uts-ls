import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An object for changing the values of the subattributes in a paragraph style attribute.
 */
export class NSMutableParagraphStyle extends UIKit.NSParagraphStyle{
    /**
     * The distance in points between the bottom of one line fragment and the top of the next.
     */
    lineSpacing: CoreGraphics.CGFloat
    /**
     * The space after the end of the paragraph.
     */
    paragraphSpacing: CoreGraphics.CGFloat
    /**
     * The text alignment of the paragraph.
     */
    alignment: UIKit.NSTextAlignment
    /**
     * The indentation of the first line of the paragraph.
     */
    firstLineHeadIndent: CoreGraphics.CGFloat
    /**
     * The indentation of the paragraph’s lines other than the first.
     */
    headIndent: CoreGraphics.CGFloat
    /**
     * The trailing indentation of the paragraph.
     */
    tailIndent: CoreGraphics.CGFloat
    /**
     * The mode for breaking lines in the paragraph.
     */
    lineBreakMode: UIKit.NSLineBreakMode
    /**
     * The paragraph’s minimum line height.
     */
    minimumLineHeight: CoreGraphics.CGFloat
    /**
     * The paragraph’s maximum line height.
     */
    maximumLineHeight: CoreGraphics.CGFloat
    /**
     * The base writing direction for the paragraph. 
     */
    baseWritingDirection: UIKit.NSWritingDirection
    /**
     * The line height multiple.
     */
    lineHeightMultiple: CoreGraphics.CGFloat
    /**
     * The distance between the paragraph’s top and the beginning of its text content.
     */
    paragraphSpacingBefore: CoreGraphics.CGFloat
    /**
     * The paragraph’s threshold for hyphenation.
     */
    hyphenationFactor: Swift.Float
    usesDefaultHyphenation: Swift.Bool
    /**
     * The text tab objects that represent the paragraph’s tab stops.
     */
    tabStops: 
    /**
     * A number used as the document’s default tab spacing.
     */
    defaultTabInterval: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether the system tightens intercharacter spacing before truncating text.
     */
    allowsDefaultTighteningForTruncation: Swift.Bool
    /**
     * The strategies that the text system may use to break lines while laying out the paragraph.
     */
    lineBreakStrategy: UIKit.NSParagraphStyle.LineBreakStrategy
    /**
     * The text lists that contain the paragraph.
     */
    textLists: UIKit.NSTextList[]
    /**
     * Adds the specified tab stop to the paragraph.
     * @paramLabel _
     */
    addTabStop(param1: UIKit.NSTextTab): void;
    /**
     * Removes the first text tab with a location and type equal to the specified tab stop.
     * @paramLabel _
     */
    removeTabStop(param1: UIKit.NSTextTab): void;
    /**
     * Replaces the subattributes of the paragraph with those in the specified paragraph style object.
     * @paramLabel _
     */
    setParagraphStyle(param1: UIKit.NSParagraphStyle): void;
    constructor();
}