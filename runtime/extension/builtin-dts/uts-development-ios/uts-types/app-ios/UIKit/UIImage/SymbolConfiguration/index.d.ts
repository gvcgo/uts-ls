import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

export namespace UIImage{
    /**
     * An object that contains the specific font, size, style, and weight attributes to apply to a symbol image.
     */
    export class SymbolConfiguration extends UIKit.UIImage.Configuration{
        /**
         * A symbol configuration object that contains unspecified values for all attributes.
         */
        static unspecified: UIKit.UIImage.SymbolConfiguration
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel scale
         */
        constructor(scale: UIKit.UIImage.SymbolScale);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel pointSize
         */
        constructor(pointSize: CoreGraphics.CGFloat);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel weight
         */
        constructor(weight: UIKit.UIImage.SymbolWeight);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel pointSize
         * @paramLabel weight
         */
        constructor(pointSize: CoreGraphics.CGFloat, weight: UIKit.UIImage.SymbolWeight);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel pointSize
         * @paramLabel weight
         * @paramLabel scale
         */
        constructor(pointSize: CoreGraphics.CGFloat, weight: UIKit.UIImage.SymbolWeight, scale: UIKit.UIImage.SymbolScale);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel textStyle
         */
        constructor(textStyle: UIKit.UIFont.TextStyle);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel textStyle
         * @paramLabel scale
         */
        constructor(textStyle: UIKit.UIFont.TextStyle, scale: UIKit.UIImage.SymbolScale);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel font
         */
        constructor(font: UIKit.UIFont);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel font
         * @paramLabel scale
         */
        constructor(font: UIKit.UIFont, scale: UIKit.UIImage.SymbolScale);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel hierarchicalColor
         */
        constructor(hierarchicalColor: UIKit.UIColor);
        /**
         * Creates a color configuration with a color scheme from a palette of multiple colors.
         * @paramLabel paletteColors
         */
        constructor(paletteColors: UIKit.UIColor[]);
        /**
         * Creates a color configuration that specifies that the symbol image uses its multicolor variant, if one exists.
         */
        static preferringMulticolor(): SymbolConfiguration;
        /**
         * Creates a color configuration that specifies that the symbol image uses its monochrome variant.
         */
        static preferringMonochrome(): SymbolConfiguration;
        /**
         * Returns a copy of the current symbol configuration object without font text style information.
         */
        configurationWithoutTextStyle(): SymbolConfiguration;
        /**
         * Returns a copy of the current symbol configuration object without scale information.
         */
        configurationWithoutScale(): SymbolConfiguration;
        /**
         * Returns a copy of the current symbol configuration object without weight information.
         */
        configurationWithoutWeight(): SymbolConfiguration;
        /**
         * Returns a copy of the current symbol configuration object without point-size and weight information.
         */
        configurationWithoutPointSizeAndWeight(): SymbolConfiguration;
        /**
         * Returns a Boolean value that indicates whether the configuration objects are equivalent.
         * @paramLabel to
         */
        isEqual(to: UIKit.UIImage.SymbolConfiguration): Swift.Bool;
    }
}