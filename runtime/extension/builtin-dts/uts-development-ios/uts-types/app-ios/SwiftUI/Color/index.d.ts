export * from "./RGBColorSpace"

import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A representation of a color that adapts to a given context.
 */
export class Color{
    /**
     * A Core Graphics representation of the color, if available.
     */
    cgColor: CoreGraphics.CGColor
    /**
     * Hashes the essential components of the color by feeding them into the
 
given hash function.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * A textual representation of the color.
     */
    description: Swift.String
    /**
     * The hashed value of the color.
     */
    hashValue: Swift.Int
    /**
     * Creates a color from a Core Graphics color.
     * @paramLabel _
     */
    constructor(param1: CoreGraphics.CGColor);
    /**
     * Creates a color from a Core Graphics color.
     * @paramLabel cgColor
     */
    constructor(cgColor: CoreGraphics.CGColor);
    /**
     * Creates a color from a Core Graphics color.
     * @paramLabel _
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel opacity
     */
    constructor(param1: SwiftUI.Color.RGBColorSpace, red: Swift.Double, green: Swift.Double, blue: Swift.Double, opacity: Swift.Double);
    /**
     * Creates a color from a Core Graphics color.
     * @paramLabel _
     * @paramLabel white
     * @paramLabel opacity
     */
    constructor(param1: SwiftUI.Color.RGBColorSpace, white: Swift.Double, opacity: Swift.Double);
    /**
     * Creates a color from a Core Graphics color.
     * @paramLabel hue
     * @paramLabel saturation
     * @paramLabel brightness
     * @paramLabel opacity
     */
    constructor(hue: Swift.Double, saturation: Swift.Double, brightness: Swift.Double, opacity: Swift.Double);
    /**
     * A color that reflects the accent color of the system or app.
     */
    static accentColor: SwiftUI.Color
    /**
     * A context-dependent red color suitable for use in UI elements.
     */
    static red: SwiftUI.Color
    /**
     * A context-dependent orange color suitable for use in UI elements.
     */
    static orange: SwiftUI.Color
    /**
     * A context-dependent yellow color suitable for use in UI elements.
     */
    static yellow: SwiftUI.Color
    /**
     * A context-dependent green color suitable for use in UI elements.
     */
    static green: SwiftUI.Color
    /**
     * A context-dependent mint color suitable for use in UI elements.
     */
    static mint: SwiftUI.Color
    /**
     * A context-dependent teal color suitable for use in UI elements.
     */
    static teal: SwiftUI.Color
    /**
     * A context-dependent cyan color suitable for use in UI elements.
     */
    static cyan: SwiftUI.Color
    /**
     * A context-dependent blue color suitable for use in UI elements.
     */
    static blue: SwiftUI.Color
    /**
     * A context-dependent indigo color suitable for use in UI elements.
     */
    static indigo: SwiftUI.Color
    /**
     * A context-dependent purple color suitable for use in UI elements.
     */
    static purple: SwiftUI.Color
    /**
     * A context-dependent pink color suitable for use in UI elements.
     */
    static pink: SwiftUI.Color
    /**
     * A context-dependent brown color suitable for use in UI elements.
     */
    static brown: SwiftUI.Color
    /**
     * A white color suitable for use in UI elements.
     */
    static white: SwiftUI.Color
    /**
     * A context-dependent gray color suitable for use in UI elements.
     */
    static gray: SwiftUI.Color
    /**
     * A black color suitable for use in UI elements.
     */
    static black: SwiftUI.Color
    /**
     * A clear color suitable for use in UI elements.
     */
    static clear: SwiftUI.Color
    /**
     * The color to use for primary content.
     */
    static primary: SwiftUI.Color
    /**
     * The color to use for secondary content.
     */
    static secondary: SwiftUI.Color
    /**
     * Creates a color from a Core Graphics color.
     * @paramLabel _
     * @paramLabel bundle
     */
    constructor(param1: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a color from a Core Graphics color.
     * @paramLabel _
     */
    constructor(param1: UIKit.UIColor);
    /**
     * Creates a color from a Core Graphics color.
     * @paramLabel uiColor
     */
    constructor(uiColor: UIKit.UIColor);
    /**
     * Multiplies the opacity of the color by the given amount.
     * @paramLabel _
     */
    opacity(param1: Swift.Double): SwiftUI.Color;
    /**
     * Returns the standard gradient for the color 
.
     */
    gradient: SwiftUI.AnyGradient
    /**
     * One group of colors–constant colors–created with explicitly specified
 
component values are transferred as is.
     */
    static transferRepresentation: some
}