import * as SwiftUI from 'SwiftUI';

/**
 * A gauge style that displays an open ring with a marker that appears at a
 
point along the ring to indicate the gauge’s current value.
 */
export class AccessoryCircularGaugeStyle{
    /**
     * Creates an accessory circular gauge style.
     */
    constructor();
    /**
     * Creates a view representing the body of a gauge.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.GaugeStyleConfiguration): some;
}