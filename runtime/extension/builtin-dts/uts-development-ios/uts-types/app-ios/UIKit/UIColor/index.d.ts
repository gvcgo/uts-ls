import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * An object that stores color data and sometimes opacity.
 */
export class UIColor extends ObjectiveC.NSObject{
    /**
     * Creates a color object using the specified image object.
     * @paramLabel white
     * @paramLabel alpha
     */
    constructor(white: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color object using the specified image object.
     * @paramLabel hue
     * @paramLabel saturation
     * @paramLabel brightness
     * @paramLabel alpha
     */
    constructor(hue: CoreGraphics.CGFloat, saturation: CoreGraphics.CGFloat, brightness: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color object using the specified image object.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    constructor(red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color object using the specified image object.
     * @paramLabel displayP3Red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    constructor(displayP3Red: CoreGraphics.CGFloat, green: CoreGraphics.CGFloat, blue: CoreGraphics.CGFloat, alpha: CoreGraphics.CGFloat);
    /**
     * Creates a color object using the specified image object.
     * @paramLabel cgColor
     */
    constructor(cgColor: CoreGraphics.CGColor);
    /**
     * Creates a color object using the specified image object.
     * @paramLabel patternImage
     */
    constructor(patternImage: UIKit.UIImage);
    /**
     * Creates a color object using the specified image object.
     * @paramLabel ciColor
     */
    constructor(ciColor: CoreImage.CIColor);
    /**
     * A color object in the sRGB color space with a grayscale value of 
 and an alpha value of 
.
     */
    static black: UIKit.UIColor
    /**
     * A color object with a grayscale value of 1/3 and an alpha value of 
.
     */
    static darkGray: UIKit.UIColor
    /**
     * A color object with a grayscale value of 2/3 and an alpha value of 
.
     */
    static lightGray: UIKit.UIColor
    /**
     * A color object with a grayscale value of 
 and an alpha value of 
.
     */
    static white: UIKit.UIColor
    /**
     * A color object with a grayscale value of 
 and an alpha value of 
.
     */
    static gray: UIKit.UIColor
    /**
     * A color object with RGB values of 
, 
, and 
, and an alpha value of 
.
     */
    static red: UIKit.UIColor
    /**
     * A color object with RGB values of 
, 
, and 
, and an alpha value of 
.
     */
    static green: UIKit.UIColor
    /**
     * A color object with RGB values of 
, 
, and 
, and an alpha value of 
.
     */
    static blue: UIKit.UIColor
    /**
     * A color object with RGB values of 
, 
, and 
, and an alpha value of 
.
     */
    static cyan: UIKit.UIColor
    /**
     * A color object with RGB values of 
, 
, and 
, and an alpha value of 
.
     */
    static yellow: UIKit.UIColor
    /**
     * A color object with RGB values of 
, 
, and 
, and an alpha value of 
.
     */
    static magenta: UIKit.UIColor
    /**
     * A color object with RGB values of 
, 
, and 
, and an alpha value of 
.
     */
    static orange: UIKit.UIColor
    /**
     * A color object with RGB values of 
, 
, and 
, and an alpha value of 
.
     */
    static purple: UIKit.UIColor
    /**
     * A color object with RGB values of 
, 
, and 
, and an alpha value of 
.
     */
    static brown: UIKit.UIColor
    /**
     * A color object with grayscale and alpha values that are both 
.
     */
    static clear: UIKit.UIColor
    /**
     * Sets the color of subsequent stroke and fill operations to the color that the receiver represents.
     */
    set(): void;
    /**
     * Sets the color of subsequent fill operations to the color that the receiver represents.
     */
    setFill(): void;
    /**
     * Sets the color of subsequent stroke operations to the color that the receiver represents.
     */
    setStroke(): void;
    /**
     * Returns the grayscale components of the color.
     * @paramLabel _
     * @paramLabel alpha
     */
    getWhite(param1: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, alpha: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Bool;
    /**
     * Returns the components that form the color in the HSB color space.
     * @paramLabel _
     * @paramLabel saturation
     * @paramLabel brightness
     * @paramLabel alpha
     */
    getHue(param1: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, saturation: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, brightness: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, alpha: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Bool;
    /**
     * Returns the components that form the color in the RGB color space.
     * @paramLabel _
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    getRed(param1: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, green: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, blue: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>, alpha: Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>): Swift.Bool;
    /**
     * Creates a color object that has the same color space and component values as the receiver, but has the specified alpha component.
     * @paramLabel _
     */
    withAlphaComponent(param1: CoreGraphics.CGFloat): UIKit.UIColor;
    /**
     * The Quartz color that corresponds to the color object.
     */
    cgColor: CoreGraphics.CGColor
    /**
     * The Core Image color that corresponds to the color object.
     */
    ciColor: CoreImage.CIColor
    /**
     * Creates a color object using the specified image object.
     */
    constructor();
    /**
     * Creates a color object using the specified image object.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Creates a color object using the specified image object.
     * @paramLabel named
     * @paramLabel in
     * @paramLabel compatibleWith
     */
    constructor(named: Swift.String, _in: Foundation.Bundle, compatibleWith: UIKit.UITraitCollection);
    /**
     * Creates a color object using the specified image object.
     * @paramLabel dynamicProvider
     */
    constructor(dynamicProvider: (param0: (UIKit.UITraitCollection))=> UIKit.UIColor);
    /**
     * Returns the version of the current color that results from the specified traits.
     * @paramLabel with
     */
    resolvedColor(_with: UIKit.UITraitCollection): UIKit.UIColor;
    /**
     * A red color that automatically adapts to the current trait environment.
     */
    static systemRed: UIKit.UIColor
    /**
     * A green color that automatically adapts to the current trait environment.
     */
    static systemGreen: UIKit.UIColor
    /**
     * A blue color that automatically adapts to the current trait environment.
     */
    static systemBlue: UIKit.UIColor
    /**
     * An orange color that automatically adapts to the current trait environment.
     */
    static systemOrange: UIKit.UIColor
    /**
     * A yellow color that automatically adapts to the current trait environment.
     */
    static systemYellow: UIKit.UIColor
    /**
     * A pink color that automatically adapts to the current trait environment.
     */
    static systemPink: UIKit.UIColor
    /**
     * A purple color that automatically adapts to the current trait environment.
     */
    static systemPurple: UIKit.UIColor
    /**
     * A teal color that automatically adapts to the current trait environment.
     */
    static systemTeal: UIKit.UIColor
    /**
     * An indigo color that automatically adapts to the current trait environment.
     */
    static systemIndigo: UIKit.UIColor
    /**
     * A brown color that automatically adapts to the current trait environment.
     */
    static systemBrown: UIKit.UIColor
    /**
     * A mint color that automatically adapts to the current trait environment.
     */
    static systemMint: UIKit.UIColor
    /**
     * A cyan color that automatically adapts to the current trait environment.
     */
    static systemCyan: UIKit.UIColor
    /**
     * The standard base gray color that adapts to the environment.
     */
    static systemGray: UIKit.UIColor
    /**
     * A second-level shade of gray that adapts to the environment.
     */
    static systemGray2: UIKit.UIColor
    /**
     * A third-level shade of gray that adapts to the environment.
     */
    static systemGray3: UIKit.UIColor
    /**
     * A fourth-level shade of gray that adapts to the environment.
     */
    static systemGray4: UIKit.UIColor
    /**
     * A fifth-level shade of gray that adapts to the environment.
     */
    static systemGray5: UIKit.UIColor
    /**
     * A sixth-level shade of gray that adapts to the environment.
     */
    static systemGray6: UIKit.UIColor
    /**
     * A color value that resolves at runtime based on the current tint color of the app or trait hierarchy.
     */
    static tintColor: UIKit.UIColor
    /**
     * The color for text labels that contain primary content.
     */
    static label: UIKit.UIColor
    /**
     * The color for text labels that contain secondary content.
     */
    static secondaryLabel: UIKit.UIColor
    /**
     * The color for text labels that contain tertiary content.
     */
    static tertiaryLabel: UIKit.UIColor
    /**
     * The color for text labels that contain quaternary content.
     */
    static quaternaryLabel: UIKit.UIColor
    /**
     * The specified color for links.
     */
    static link: UIKit.UIColor
    /**
     * The color for placeholder text in controls or text views.
     */
    static placeholderText: UIKit.UIColor
    /**
     * The color for thin borders or divider lines that allows some underlying content to be visible.
     */
    static separator: UIKit.UIColor
    /**
     * The color for borders or divider lines that hides any underlying content.
     */
    static opaqueSeparator: UIKit.UIColor
    /**
     * The color for the main background of your interface.
     */
    static systemBackground: UIKit.UIColor
    /**
     * The color for content layered on top of the main background.
     */
    static secondarySystemBackground: UIKit.UIColor
    /**
     * The color for content layered on top of secondary backgrounds.
     */
    static tertiarySystemBackground: UIKit.UIColor
    /**
     * The color for the main background of your grouped interface.
     */
    static systemGroupedBackground: UIKit.UIColor
    /**
     * The color for content layered on top of the main background of your grouped interface.
     */
    static secondarySystemGroupedBackground: UIKit.UIColor
    /**
     * The color for content layered on top of secondary backgrounds of your grouped interface.
     */
    static tertiarySystemGroupedBackground: UIKit.UIColor
    /**
     * An overlay fill color for thin and small shapes.
     */
    static systemFill: UIKit.UIColor
    /**
     * An overlay fill color for medium-size shapes.
     */
    static secondarySystemFill: UIKit.UIColor
    /**
     * An overlay fill color for large shapes.
     */
    static tertiarySystemFill: UIKit.UIColor
    /**
     * An overlay fill color for large areas that contain complex content.
     */
    static quaternarySystemFill: UIKit.UIColor
    /**
     * The nonadaptable system color for text on a dark background.
     */
    static lightText: UIKit.UIColor
    /**
     * The nonadaptable system color for text on a light background.
     */
    static darkText: UIKit.UIColor
    /**
     * The system color to use for the background of a grouped table.
     */
    static groupTableViewBackground: UIKit.UIColor
    /**
     * A localized description of the color for accessibility attributes.
     */
    accessibilityName: Swift.String
}