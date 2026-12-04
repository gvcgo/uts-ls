export * from "./TextTransform"
export * from "./TextAlignment"

import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIListContentConfiguration{
    /**
     * Properties that affect the list content configuration’s text.
     */
    export class TextProperties{
        /**
         * The font for the text.
         */
        font: UIKit.UIFont
        /**
         * The color of the text.
         */
        color: UIKit.UIColor
        /**
         * The color transformer for resolving the text color. 
         */
        colorTransformer: UIKit.UIConfigurationColorTransformer
        /**
         * Generates the resolved color for the specified color, using the text color and color transformer.  
         */
        resolvedColor(): UIKit.UIColor;
        /**
         * The alignment for the text.
         */
        alignment: UIKit.UIListContentConfiguration.TextProperties.TextAlignment
        /**
         * The line break mode to use for the text.
         */
        lineBreakMode: UIKit.NSLineBreakMode
        /**
         * The maximum number of lines for the text.
         */
        numberOfLines: Swift.Int
        /**
         * A Boolean value that detemines whether the configuration automatically adjusts the font size of the text when necessary to fit in the available width. 
         */
        adjustsFontSizeToFitWidth: Swift.Bool
        /**
         * The smallest multiplier for the font size that the configuration uses to make the text fit.
         */
        minimumScaleFactor: CoreGraphics.CGFloat
        /**
         * A Boolean value that detemines whether the configuration tightens the text before truncating.
         */
        allowsDefaultTighteningForTruncation: Swift.Bool
        /**
         * A Boolean value that detemines whether the configuration automatically updates the font when the content size category changes.
         */
        adjustsFontForContentSizeCategory: Swift.Bool
        /**
         * A Boolean value that determines whether the full text displays when the pointer hovers over the truncated text.
         */
        showsExpansionTextWhenTruncated: Swift.Bool
        /**
         * The transform to apply to the text.
         */
        transform: UIKit.UIListContentConfiguration.TextProperties.TextTransform
        /**
         * Hashes the essential components of the text properties structure by feeding them into the hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
        /**
         * A textual representation of this instance.
         */
        description: Swift.String
        /**
         * A textual representation of this instance, suitable for debugging.
         */
        debugDescription: Swift.String
        /**
         * The custom mirror for this instance.
         */
        customMirror: Swift.Mirror
    }
}