export * from "./MarkedValueLabel"
export * from "./MaximumValueLabel"
export * from "./MinimumValueLabel"
export * from "./CurrentValueLabel"
export * from "./Label"

import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

/**
 * The properties of a gauge instance.
 */
export class GaugeStyleConfiguration{
    /**
     * The current value of the gauge.
     */
    value: Swift.Double
    /**
     * A view that describes the purpose of the gauge.
     */
    label: SwiftUI.GaugeStyleConfiguration.Label
    /**
     * A view that describes the current value.
     */
    currentValueLabel: SwiftUI.GaugeStyleConfiguration.CurrentValueLabel
    /**
     * A view that describes the minimum of the range for the current value.
     */
    minimumValueLabel: SwiftUI.GaugeStyleConfiguration.MinimumValueLabel
    /**
     * A view that describes the maximum of the range for the current value.
     */
    maximumValueLabel: SwiftUI.GaugeStyleConfiguration.MaximumValueLabel
}