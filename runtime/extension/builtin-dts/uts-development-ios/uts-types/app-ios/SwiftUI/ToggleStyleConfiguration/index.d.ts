export * from "./Label"

import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * The properties of a toggle instance.
 */
export class ToggleStyleConfiguration{
    /**
     * A view that describes the effect of switching the toggle between states.
     */
    label: SwiftUI.ToggleStyleConfiguration.Label
    /**
     * A binding to a state property that indicates whether the toggle is on.
     */
    isOn: Swift.Bool
    $isOn: SwiftUI.Binding<Swift.Bool>
    /**
     * Whether the 
 is currently in a mixed state.
     */
    isMixed: Swift.Bool
}