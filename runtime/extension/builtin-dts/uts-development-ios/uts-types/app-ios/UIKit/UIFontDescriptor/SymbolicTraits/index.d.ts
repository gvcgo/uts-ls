import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIFontDescriptor{
    /**
     * Constants that describe the stylistic aspects of a font.
     */
    export class SymbolicTraits{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        rawValue: Swift.UInt32
        /**
         * The font’s style is italic.
         */
        static traitItalic: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s style is boldface.
         */
        static traitBold: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters have an expanded width.
         */
        static traitExpanded: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters have a condensed width.
         */
        static traitCondensed: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters all have the same width.
         */
        static traitMonoSpace: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font uses vertical glyph variants and metrics.
         */
        static traitVertical: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font synthesizes appropriate attributes for user interface rendering, such as in control titles, if necessary.
         */
        static traitUIOptimized: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font uses a leading value that’s less than the default.
         */
        static traitTightLeading: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font uses a leading value that’s greater than the default.
         */
        static traitLooseLeading: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font family class mask that you use to access font descriptor values.
         */
        static classMask: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters include serifs, and reflect the Latin printing style of the 15th to 17th centuries.
         */
        static classOldStyleSerifs: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters include serifs, and reflect the Latin printing style of the 18th to 19th centuries.
         */
        static classTransitionalSerifs: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters include serifs, and reflect the Latin printing style of the 20th century.
         */
        static classModernSerifs: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters include variations of old style and transitional serifs.
         */
        static classClarendonSerifs: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters use square transitions, without brackets, between strokes and serifs.
         */
        static classSlabSerifs: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters include serifs, and don’t generally fit within other serif design classifications.
         */
        static classFreeformSerifs: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters don’t have serifs.
         */
        static classSansSerif: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters use highly decorated or stylized character shapes.
         */
        static classOrnamentals: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters simulate handwriting.
         */
        static classScripts: UIKit.UIFontDescriptor.SymbolicTraits
        /**
         * The font’s characters consist mainly of symbols rather than letters and numbers.
         */
        static classSymbolic: UIKit.UIFontDescriptor.SymbolicTraits
    }
}