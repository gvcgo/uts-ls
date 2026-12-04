export * from "./CurrentValueLabel"
export * from "./Label"

import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

/**
 * The properties of a progress view instance.
 */
export class ProgressViewStyleConfiguration{
    /**
     * The completed fraction of the task represented by the progress view,
 
from 
 (not yet started) to 
 (fully complete), or 
 if the
 
progress is indeterminate or relative to a date interval.
     */
    fractionCompleted: Swift.Double
    /**
     * A view that describes the task represented by the progress view.
     */
    label: SwiftUI.ProgressViewStyleConfiguration.Label
    /**
     * A view that describes the current value of a progress view.
     */
    currentValueLabel: SwiftUI.ProgressViewStyleConfiguration.CurrentValueLabel
}