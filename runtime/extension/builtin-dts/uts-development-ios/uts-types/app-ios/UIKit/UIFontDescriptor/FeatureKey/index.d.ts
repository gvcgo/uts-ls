import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIFontDescriptor{
    /**
     * Keys for retrieving feature settings. 
     */
    export class FeatureKey{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A key for identifying a font feature type such as ligature or character shape.
         */
        static featureIdentifier: UIKit.UIFontDescriptor.FeatureKey
        /**
         * A key for identifying the font feature selector. 
         */
        static typeIdentifier: UIKit.UIFontDescriptor.FeatureKey
        static type: UIKit.UIFontDescriptor.FeatureKey
        static selector: UIKit.UIFontDescriptor.FeatureKey
    }
}