import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIFontDescriptor{
    /**
     * Keys for retrieving the font descriptor's trait information. 
     */
    export class TraitKey{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The symbolic font traits.
         */
        static symbolic: UIKit.UIFontDescriptor.TraitKey
        /**
         * The numerical value that corresponds to a font face.
         */
        static weight: UIKit.UIFontDescriptor.TraitKey
        /**
         * The inter-glyph spacing of the font.
         */
        static width: UIKit.UIFontDescriptor.TraitKey
        /**
         * The relative slant angle of the font.
         */
        static slant: UIKit.UIFontDescriptor.TraitKey
    }
}