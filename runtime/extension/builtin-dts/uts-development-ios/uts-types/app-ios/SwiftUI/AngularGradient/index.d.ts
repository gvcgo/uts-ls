import * as SwiftUI from 'SwiftUI';

/**
 * An angular gradient.
 */
export class AngularGradient{
    /**
     * Creates an angular gradient from a collection of color stops.
     * @paramLabel gradient
     * @paramLabel center
     * @paramLabel startAngle
     * @paramLabel endAngle
     */
    constructor(gradient: SwiftUI.Gradient, center: SwiftUI.UnitPoint, startAngle: SwiftUI.Angle, endAngle: SwiftUI.Angle);
    /**
     * Creates an angular gradient from a collection of color stops.
     * @paramLabel colors
     * @paramLabel center
     * @paramLabel startAngle
     * @paramLabel endAngle
     */
    constructor(colors: SwiftUI.Color[], center: SwiftUI.UnitPoint, startAngle: SwiftUI.Angle, endAngle: SwiftUI.Angle);
    /**
     * Creates an angular gradient from a collection of color stops.
     * @paramLabel stops
     * @paramLabel center
     * @paramLabel startAngle
     * @paramLabel endAngle
     */
    constructor(stops: SwiftUI.Gradient.Stop[], center: SwiftUI.UnitPoint, startAngle: SwiftUI.Angle, endAngle: SwiftUI.Angle);
    /**
     * Creates an angular gradient from a collection of color stops.
     * @paramLabel gradient
     * @paramLabel center
     * @paramLabel angle
     */
    constructor(gradient: SwiftUI.Gradient, center: SwiftUI.UnitPoint, angle: SwiftUI.Angle);
    /**
     * Creates an angular gradient from a collection of color stops.
     * @paramLabel colors
     * @paramLabel center
     * @paramLabel angle
     */
    constructor(colors: SwiftUI.Color[], center: SwiftUI.UnitPoint, angle: SwiftUI.Angle);
    /**
     * Creates an angular gradient from a collection of color stops.
     * @paramLabel stops
     * @paramLabel center
     * @paramLabel angle
     */
    constructor(stops: SwiftUI.Gradient.Stop[], center: SwiftUI.UnitPoint, angle: SwiftUI.Angle);
}