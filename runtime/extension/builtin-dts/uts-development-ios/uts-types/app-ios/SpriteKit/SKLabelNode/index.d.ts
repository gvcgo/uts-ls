import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A graphical element that draws text.
 */
export class SKLabelNode extends SpriteKit.SKNode{
    /**
     * Initializes a new label object with an attributed text string.
     * @paramLabel text
     */
    constructor(text: Swift.String);
    /**
     * Initializes a new label object with an attributed text string.
     * @paramLabel attributedText
     */
    constructor(attributedText: Foundation.NSAttributedString);
    /**
     * Initializes a new label object with an attributed text string.
     * @paramLabel fontNamed
     */
    constructor(fontNamed: Swift.String);
    /**
     * The vertical position of the text within the node.
     */
    verticalAlignmentMode: SpriteKit.SKLabelVerticalAlignmentMode
    /**
     * The horizontal position of the text within the node.
     */
    horizontalAlignmentMode: SpriteKit.SKLabelHorizontalAlignmentMode
    /**
     * Determines the number of lines to draw. 
     */
    numberOfLines: Swift.Int
    /**
     * Determines the line-break mode for multiple lines. 
     */
    lineBreakMode: UIKit.NSLineBreakMode
    /**
     * The width, in screen points, after which line-break mode should be applied.
     */
    preferredMaxLayoutWidth: CoreGraphics.CGFloat
    /**
     * The font used for the text in the label.
     */
    fontName: Swift.String
    /**
     * The string that the label node displays.
     */
    text: Swift.String
    /**
     * The attributed string displayed by the label. 
     */
    attributedText: Foundation.NSAttributedString
    /**
     * The size of the font used in the label.
     */
    fontSize: CoreGraphics.CGFloat
    /**
     * The color of the label.
     */
    fontColor: UIKit.UIColor
    /**
     * A floating-point value that describes how the color is blended with the font color.
     */
    colorBlendFactor: CoreGraphics.CGFloat
    /**
     * An alternative to the font color that can be used for animations. 
     */
    color: UIKit.UIColor
    /**
     * The blend mode used to draw the label into the parent’s framebuffer.
     */
    blendMode: SpriteKit.SKBlendMode
    /**
     * Initializes a new label object with an attributed text string.
     */
    constructor();
    /**
     * Initializes a new label object with an attributed text string.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a new label object with an attributed text string.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Initializes a new label object with an attributed text string.
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}