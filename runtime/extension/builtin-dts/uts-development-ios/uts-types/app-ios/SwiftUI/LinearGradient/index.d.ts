import * as SwiftUI from 'SwiftUI';

/**
 * A linear gradient.
 */
export class LinearGradient{
    /**
     * Creates a linear gradient from a collection of color stops.
     * @paramLabel gradient
     * @paramLabel startPoint
     * @paramLabel endPoint
     */
    constructor(gradient: SwiftUI.Gradient, startPoint: SwiftUI.UnitPoint, endPoint: SwiftUI.UnitPoint);
    /**
     * Creates a linear gradient from a collection of color stops.
     * @paramLabel colors
     * @paramLabel startPoint
     * @paramLabel endPoint
     */
    constructor(colors: SwiftUI.Color[], startPoint: SwiftUI.UnitPoint, endPoint: SwiftUI.UnitPoint);
    /**
     * Creates a linear gradient from a collection of color stops.
     * @paramLabel stops
     * @paramLabel startPoint
     * @paramLabel endPoint
     */
    constructor(stops: SwiftUI.Gradient.Stop[], startPoint: SwiftUI.UnitPoint, endPoint: SwiftUI.UnitPoint);
}