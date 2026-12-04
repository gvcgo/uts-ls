import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The common properties for an element that has touch state input.
 */
export interface GCTouchedStateInput<GCTouchedStateInput> extends NSObjectProtocol{
    /**
     * A block that the element calls when its touch value changes.
     */
    touchedDidChangeHandler: (param0: [GameController.GCPhysicalInputElement, GameController.GCTouchedStateInput, Swift.Bool])=> void
    /**
     * A Boolean value that indicates whether the user touches the button.
     */
    isTouched: Swift.Bool
    /**
     * The time of the most recent touch state change.
     */
    lastTouchedStateTimestamp: Swift.Double
    /**
     * The time in seconds between the last touch state change and the current time.
     */
    lastTouchedStateLatency: Swift.Double
}