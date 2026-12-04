import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreText from 'CoreText';

/**
 * A reference to a Core Text font object.
 */
export class CTFont{
    /**
     * @paramLabel _
     * @paramLabel size
     */
    constructor(param1: CoreFoundation.CFString, size: CoreGraphics.CGFloat);
    /**
     * @paramLabel _
     * @paramLabel transform
     */
    constructor(param1: CoreFoundation.CFString, transform: CoreFoundation.CGAffineTransform);
    /**
     * @paramLabel _
     * @paramLabel size
     */
    constructor(param1: CoreText.CTFontDescriptor, size: CoreGraphics.CGFloat);
    /**
     * @paramLabel _
     * @paramLabel transform
     */
    constructor(param1: CoreText.CTFontDescriptor, transform: CoreFoundation.CGAffineTransform);
    /**
     * @paramLabel _
     * @paramLabel size
     */
    constructor(param1: CoreText.CTFontUIFontType, size: CoreGraphics.CGFloat);
    /**
     * @paramLabel _
     * @paramLabel size
     * @paramLabel language
     */
    constructor(param1: CoreText.CTFontUIFontType, size: CoreGraphics.CGFloat, language: CoreFoundation.CFString);
    /**
     * @paramLabel font
     * @paramLabel string
     * @paramLabel range
     */
    constructor(font: CoreText.CTFont, _string: CoreFoundation.CFString, range: CoreFoundation.CFRange);
    /**
     * @paramLabel font
     * @paramLabel string
     * @paramLabel range
     * @paramLabel language
     */
    constructor(font: CoreText.CTFont, _string: CoreFoundation.CFString, range: CoreFoundation.CFRange, language: CoreFoundation.CFString);
}