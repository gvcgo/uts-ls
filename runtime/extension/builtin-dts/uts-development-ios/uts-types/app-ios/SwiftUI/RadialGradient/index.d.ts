import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

/**
 * A radial gradient.
 */
export class RadialGradient{
    /**
     * Creates a radial gradient from a collection of color stops.
     * @paramLabel gradient
     * @paramLabel center
     * @paramLabel startRadius
     * @paramLabel endRadius
     */
    constructor(gradient: SwiftUI.Gradient, center: SwiftUI.UnitPoint, startRadius: CoreGraphics.CGFloat, endRadius: CoreGraphics.CGFloat);
    /**
     * Creates a radial gradient from a collection of color stops.
     * @paramLabel colors
     * @paramLabel center
     * @paramLabel startRadius
     * @paramLabel endRadius
     */
    constructor(colors: SwiftUI.Color[], center: SwiftUI.UnitPoint, startRadius: CoreGraphics.CGFloat, endRadius: CoreGraphics.CGFloat);
    /**
     * Creates a radial gradient from a collection of color stops.
     * @paramLabel stops
     * @paramLabel center
     * @paramLabel startRadius
     * @paramLabel endRadius
     */
    constructor(stops: SwiftUI.Gradient.Stop[], center: SwiftUI.UnitPoint, startRadius: CoreGraphics.CGFloat, endRadius: CoreGraphics.CGFloat);
}