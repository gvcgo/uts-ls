export * from "./SystemDesign"
export * from "./FeatureKey"
export * from "./TraitKey"
export * from "./AttributeName"
export * from "./SymbolicTraits"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A collection of attributes that describes a font.
 */
export class UIFontDescriptor extends ObjectiveC.NSObject{
    /**
     * Creates a font descriptor from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a font descriptor from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The PostScript name of the font descriptor.
     */
    postscriptName: Swift.String
    /**
     * The point size of the font descriptor.
     */
    pointSize: CoreGraphics.CGFloat
    /**
     * The current transform matrix of the font descriptor.
     */
    matrix: CoreFoundation.CGAffineTransform
    /**
     * The traits of the font descriptor.
     */
    symbolicTraits: UIKit.UIFontDescriptor.SymbolicTraits
    /**
     * Returns the font attribute that the corresponding key specifies.
     * @paramLabel forKey
     */
    object(forKey: UIKit.UIFontDescriptor.AttributeName): any;
    /**
     * The font descriptor's dictionary of attributes.
     */
    fontAttributes: 
    /**
     * Returns all the fonts available in the system with specified attributes that match those of the font.
     * @paramLabel withMandatoryKeys
     */
    matchingFontDescriptors(withMandatoryKeys: Swift.Set<UIKit.UIFontDescriptor.AttributeName>): UIKit.UIFontDescriptor[];
    /**
     * Creates a font descriptor from data in an unarchiver.
     * @paramLabel name
     * @paramLabel size
     */
    constructor(name: Swift.String, size: CoreGraphics.CGFloat);
    /**
     * Creates a font descriptor from data in an unarchiver.
     * @paramLabel name
     * @paramLabel matrix
     */
    constructor(name: Swift.String, matrix: CoreFoundation.CGAffineTransform);
    /**
     * Returns a font descriptor that contains the text style and the content size category that the provided trait collection specifies.
     * @paramLabel withTextStyle
     */
    static preferredFontDescriptor(withTextStyle: UIKit.UIFont.TextStyle): UIKit.UIFontDescriptor;
    /**
     * Returns a font descriptor that contains the text style and the content size category that the provided trait collection specifies.
     * @paramLabel withTextStyle
     * @paramLabel compatibleWith
     */
    static preferredFontDescriptor(withTextStyle: UIKit.UIFont.TextStyle, compatibleWith: UIKit.UITraitCollection): UIKit.UIFontDescriptor;
    /**
     * Creates a font descriptor from data in an unarchiver.
     * @paramLabel fontAttributes
     */
    constructor(fontAttributes: );
    /**
     * Returns a new font descriptor that is the same as the existing descriptor, but with the specified attributes taking precedence over the existing ones.
     * @paramLabel _
     */
    addingAttributes(param1: ): UIKit.UIFontDescriptor;
    /**
     * Returns a new font descriptor that is the same as the existing font descriptor, but with the specified point size.
     * @paramLabel _
     */
    withSize(param1: CoreGraphics.CGFloat): UIKit.UIFontDescriptor;
    /**
     * Returns a new font descriptor that is the same as the existing font descriptor, but with the specified matrix.
     * @paramLabel _
     */
    withMatrix(param1: CoreFoundation.CGAffineTransform): UIKit.UIFontDescriptor;
    /**
     * Returns a new font descriptor that is the same as the existing font descriptor, but with the specified face.
     * @paramLabel _
     */
    withFace(param1: Swift.String): UIKit.UIFontDescriptor;
    /**
     * Returns a new font descriptor whose attributes are the same as the existing font descriptor, but from the specified family.
     * @paramLabel _
     */
    withFamily(param1: Swift.String): UIKit.UIFontDescriptor;
    /**
     * Returns a new font descriptor that is the same as the existing font descriptor, but with the specified symbolic traits.
     * @paramLabel _
     */
    withSymbolicTraits(param1: UIKit.UIFontDescriptor.SymbolicTraits): UIKit.UIFontDescriptor;
    /**
     * Returns a new font descriptor that is the same as the existing descriptor, but with the specified design.
     * @paramLabel _
     */
    withDesign(param1: UIKit.UIFontDescriptor.SystemDesign): UIKit.UIFontDescriptor;
}