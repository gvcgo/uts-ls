import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIFontDescriptor{
    /**
     * Constants that describe font attributes.
     */
    export class AttributeName{
        /**
         * Creates an attribute name with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The font family attribute.
         */
        static family: UIKit.UIFontDescriptor.AttributeName
        /**
         * The font name attribute.
         */
        static name: UIKit.UIFontDescriptor.AttributeName
        /**
         * The font face attribute.
         */
        static face: UIKit.UIFontDescriptor.AttributeName
        /**
         * The font size attribute.
         */
        static size: UIKit.UIFontDescriptor.AttributeName
        /**
         * The font’s visible name attribute.
         */
        static visibleName: UIKit.UIFontDescriptor.AttributeName
        /**
         * The font’s transformation matrix attribute.
         */
        static matrix: UIKit.UIFontDescriptor.AttributeName
        /**
         * The character set attribute.
         */
        static characterSet: UIKit.UIFontDescriptor.AttributeName
        /**
         * The cascading list attribute.
         */
        static cascadeList: UIKit.UIFontDescriptor.AttributeName
        /**
         * The font traits dictionary attribute.
         */
        static traits: UIKit.UIFontDescriptor.AttributeName
        /**
         * The glyph advancement attribute.
         */
        static fixedAdvance: UIKit.UIFontDescriptor.AttributeName
        /**
         * The font feature settings attribute.
         */
        static featureSettings: UIKit.UIFontDescriptor.AttributeName
        /**
         * The text style attribute.
         */
        static textStyle: UIKit.UIFontDescriptor.AttributeName
    }
}