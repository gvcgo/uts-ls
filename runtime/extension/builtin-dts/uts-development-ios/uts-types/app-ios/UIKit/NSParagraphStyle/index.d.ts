export * from "./LineBreakStrategy"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The paragraph or ruler attributes for an attributed string.
 */
export class NSParagraphStyle extends ObjectiveC.NSObject{
    /**
     * The default paragraph style.
     */
    static default: UIKit.NSParagraphStyle
    /**
     * Returns the default writing direction for the specified language.
     * @paramLabel forLanguage
     */
    static defaultWritingDirection(forLanguage: Swift.String): UIKit.NSWritingDirection;
    /**
     * The distance in points between the bottom of one line fragment and the top of the next.
     */
    lineSpacing: CoreGraphics.CGFloat
    /**
     * Distance between the bottom of this paragraph and top of next.
     */
    paragraphSpacing: CoreGraphics.CGFloat
    /**
     * The text alignment of the paragraph.
     */
    alignment: UIKit.NSTextAlignment
    /**
     * The indentation of the paragraph’s lines other than the first.
     */
    headIndent: CoreGraphics.CGFloat
    /**
     * The trailing indentation of the paragraph.
     */
    tailIndent: CoreGraphics.CGFloat
    /**
     * The indentation of the first line of the paragraph.
     */
    firstLineHeadIndent: CoreGraphics.CGFloat
    /**
     * The paragraph’s minimum line height.
     */
    minimumLineHeight: CoreGraphics.CGFloat
    /**
     * The paragraph’s maximum line height.
     */
    maximumLineHeight: CoreGraphics.CGFloat
    /**
     * The mode for breaking lines in the paragraph that don’t fit within a container.
     */
    lineBreakMode: UIKit.NSLineBreakMode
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
    /**
     * A Boolean value that indicates whether the paragraph style uses the system hyphenation settings.
     */
    usesDefaultHyphenation: Swift.Bool
    /**
     * The text tab objects that represent the paragraph’s tab stops.
     */
    tabStops: UIKit.NSTextTab[]
    /**
     * The documentwide default tab interval.
     */
    defaultTabInterval: CoreGraphics.CGFloat
    /**
     * The text lists that contain the paragraph.
     */
    textLists: UIKit.NSTextList[]
    /**
     * A Boolean value that indicates whether the system tightens character spacing before truncating text.
     */
    allowsDefaultTighteningForTruncation: Swift.Bool
    /**
     * The strategy for breaking lines while laying out paragraphs.
     */
    lineBreakStrategy: UIKit.NSParagraphStyle.LineBreakStrategy
    constructor();
}