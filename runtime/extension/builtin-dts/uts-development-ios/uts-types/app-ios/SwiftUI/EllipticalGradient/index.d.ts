import * as CoreGraphics from 'CoreGraphics';
import * as SwiftUI from 'SwiftUI';

export class EllipticalGradient{
    /**
     * @paramLabel gradient
     * @paramLabel center
     * @paramLabel startRadiusFraction
     * @paramLabel endRadiusFraction
     */
    constructor(gradient: SwiftUI.Gradient, center: SwiftUI.UnitPoint, startRadiusFraction: CoreGraphics.CGFloat, endRadiusFraction: CoreGraphics.CGFloat);
    /**
     * @paramLabel colors
     * @paramLabel center
     * @paramLabel startRadiusFraction
     * @paramLabel endRadiusFraction
     */
    constructor(colors: SwiftUI.Color[], center: SwiftUI.UnitPoint, startRadiusFraction: CoreGraphics.CGFloat, endRadiusFraction: CoreGraphics.CGFloat);
    /**
     * @paramLabel stops
     * @paramLabel center
     * @paramLabel startRadiusFraction
     * @paramLabel endRadiusFraction
     */
    constructor(stops: SwiftUI.Gradient.Stop[], center: SwiftUI.UnitPoint, startRadiusFraction: CoreGraphics.CGFloat, endRadiusFraction: CoreGraphics.CGFloat);
}