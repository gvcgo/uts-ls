import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

export namespace UIFont{
    /**
     * Constants that represent standard typeface styles.
     */
    export class Weight{
        /**
         * @paramLabel _
         */
        constructor(param1: CoreGraphics.CGFloat);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: CoreGraphics.CGFloat);
        rawValue: CoreGraphics.CGFloat
        /**
         * The ultra-light font weight.
         */
        static ultraLight: UIKit.UIFont.Weight
        /**
         * The thin font weight.
         */
        static thin: UIKit.UIFont.Weight
        /**
         * The light font weight.
         */
        static light: UIKit.UIFont.Weight
        /**
         * The regular font weight.
         */
        static regular: UIKit.UIFont.Weight
        /**
         * The medium font weight.
         */
        static medium: UIKit.UIFont.Weight
        /**
         * The semibold font weight.
         */
        static semibold: UIKit.UIFont.Weight
        /**
         * The bold font weight
         */
        static bold: UIKit.UIFont.Weight
        /**
         * The heavy font weight.
         */
        static heavy: UIKit.UIFont.Weight
        /**
         * The black font weight.
         */
        static black: UIKit.UIFont.Weight
        /**
         * Provides the corresponding symbol weight for this font weight.
         */
        symbolWeight(): UIKit.UIImage.SymbolWeight;
    }
}