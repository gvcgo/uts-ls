import * as SwiftUI from 'SwiftUI';

/**
 * A gauge style that displays bar that fills from leading to trailing
 
edges as the gauge’s current value increases.
 */
export class AccessoryLinearCapacityGaugeStyle{
    /**
     * Creates an accessory linear capacity gauge style.
     */
    constructor();
    /**
     * Creates a view representing the body of a gauge.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.GaugeStyleConfiguration): some;
}