import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The common properties for an element that has press state input, such as input from a button.
 */
export interface GCPressedStateInput<GCPressedStateInput> extends NSObjectProtocol{
    /**
     * The block that the profile calls when an element’s press state changes.
     */
    pressedDidChangeHandler: (param0: [GameController.GCPhysicalInputElement, GameController.GCPressedStateInput, Swift.Bool])=> void
    /**
     * A Boolean value that indicates whether the user presses the button.
     */
    isPressed: Swift.Bool
    /**
     * The time of the most recent press state change.
     */
    lastPressedStateTimestamp: Swift.Double
    /**
     * The time in seconds between the last press state change and the current time.
     */
    lastPressedStateLatency: Swift.Double
}