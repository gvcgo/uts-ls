import * as UIKit from 'UIKit';

/**
 * A transformer that generates a modified output color from an input color.
 */
export class UIConfigurationColorTransformer{
    /**
     * The transform closure of the color transformer.
     */
    transform: (param0: (UIKit.UIColor))=> UIKit.UIColor
    /**
     * Creates a color transformer with the specified closure.
     * @paramLabel _
     */
    constructor(param1: (param0: (UIKit.UIColor))=> UIKit.UIColor);
    /**
     * Calls the transform closure of the color transformer.
     * @paramLabel _
     */
    callAsFunction(param1: UIKit.UIColor): UIKit.UIColor;
    /**
     * Creates a color transformer that generates a grayscale version of the color.
     */
    static grayscale: UIKit.UIConfigurationColorTransformer
    /**
     * A color transformer that returns the preferred system accent color.
     */
    static preferredTint: UIKit.UIConfigurationColorTransformer
    /**
     * A color transformer that returns the color with a monochrome tint.
     */
    static monochromeTint: UIKit.UIConfigurationColorTransformer
}