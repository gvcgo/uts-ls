import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A utility object for obtaining custom fonts that scale to support Dynamic Type. 
 */
export class UIFontMetrics extends ObjectiveC.NSObject{
    /**
     * The default font metrics object for content. 
     */
    static default: UIKit.UIFontMetrics
    /**
     * Creates a font metrics object for the specified text style.
     * @paramLabel forTextStyle
     */
    constructor(forTextStyle: UIKit.UIFont.TextStyle);
    /**
     * Returns a version of the specified font that adopts the current font metrics and is constrained to the specified traits and size. 
     * @paramLabel for
     */
    scaledFont(_for: UIKit.UIFont): UIKit.UIFont;
    /**
     * Returns a version of the specified font that adopts the current font metrics and is constrained to the specified traits and size. 
     * @paramLabel for
     * @paramLabel maximumPointSize
     */
    scaledFont(_for: UIKit.UIFont, maximumPointSize: CoreGraphics.CGFloat): UIKit.UIFont;
    /**
     * Returns a version of the specified font that adopts the current font metrics and is constrained to the specified traits and size. 
     * @paramLabel for
     * @paramLabel compatibleWith
     */
    scaledFont(_for: UIKit.UIFont, compatibleWith: UIKit.UITraitCollection): UIKit.UIFont;
    /**
     * Returns a version of the specified font that adopts the current font metrics and is constrained to the specified traits and size. 
     * @paramLabel for
     * @paramLabel maximumPointSize
     * @paramLabel compatibleWith
     */
    scaledFont(_for: UIKit.UIFont, maximumPointSize: CoreGraphics.CGFloat, compatibleWith: UIKit.UITraitCollection): UIKit.UIFont;
    /**
     * Scales an arbitrary layout value based on the current Dynamic Type settings and the specified traits.
     * @paramLabel for
     */
    scaledValue(_for: CoreGraphics.CGFloat): CoreGraphics.CGFloat;
    /**
     * Scales an arbitrary layout value based on the current Dynamic Type settings and the specified traits.
     * @paramLabel for
     * @paramLabel compatibleWith
     */
    scaledValue(_for: CoreGraphics.CGFloat, compatibleWith: UIKit.UITraitCollection): CoreGraphics.CGFloat;
}