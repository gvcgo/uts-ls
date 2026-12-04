import * as SwiftUI from 'SwiftUI';

/**
 * A gauge style that displays bar with a marker that appears at a
 
point along the bar to indicate the gauge’s current value.
 */
export class AccessoryLinearGaugeStyle{
    /**
     * Creates an accessory linear gauge style.
     */
    constructor();
    /**
     * Creates a view representing the body of a gauge.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.GaugeStyleConfiguration): some;
}