import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface GaugeStyle<Self.Body>{
    /**
     * Creates a view representing the body of a gauge.
     * @paramLabel configuration
     */
    makeBody<GaugeStyle>(configuration: SwiftUI.GaugeStyleConfiguration): Self.Body;
    /**
     * A gauge style that displays a closed ring that’s partially filled in to
 
indicate the gauge’s current value.
     */
    /**
     * A gauge style that displays bar that fills from leading to trailing
 
edges as the gauge’s current value increases.
     */
    /**
     * A gauge style that displays an open ring with a marker that appears at a
 
point along the ring to indicate the gauge’s current value.
     */
    /**
     * The default gauge view style in the current context of the view being
 
styled.
     */
    /**
     * A gauge style that displays a bar that fills from leading to trailing
 
edges as the gauge’s current value increases.
     */
    /**
     * A gauge style that displays bar with a marker that appears at a
 
point along the bar to indicate the gauge’s current value.
     */
}

export namespace GaugeStyle{
    export var accessoryCircularCapacity: SwiftUI.AccessoryCircularCapacityGaugeStyle
    export var accessoryLinearCapacity: SwiftUI.AccessoryLinearCapacityGaugeStyle
    export var accessoryCircular: SwiftUI.AccessoryCircularGaugeStyle
    export var automatic: SwiftUI.DefaultGaugeStyle
    export var linearCapacity: SwiftUI.LinearCapacityGaugeStyle
    export var accessoryLinear: SwiftUI.AccessoryLinearGaugeStyle
}