import * as SwiftUI from 'SwiftUI';

/**
 * A gauge style that displays a closed ring that’s partially filled in to
 
indicate the gauge’s current value.
 */
export class AccessoryCircularCapacityGaugeStyle{
    /**
     * Creates an accessory circular capacity gauge style.
     */
    constructor();
    /**
     * Creates a view representing the body of a gauge.
     * @paramLabel configuration
     */
    makeBody(configuration: SwiftUI.GaugeStyleConfiguration): some;
}