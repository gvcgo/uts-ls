import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The common properties of inputs that provide positions along an axis that are relative to the previous position.
 */
export interface GCRelativeInput<GCRelativeInput> extends NSObjectProtocol{
    /**
     * The block that the profile calls when the element’s input changes.
     */
    deltaDidChangeHandler: (param0: [GameController.GCPhysicalInputElement, GameController.GCRelativeInput, Swift.Float])=> void
    /**
     * The most recent amount of change in values that the profile records.
     */
    delta: Swift.Float
    /**
     * A Boolean value that indicates whether the input provides analog values.
     */
    isAnalog: Swift.Bool
    /**
     * A timestamp for when the profile reports the delta value.
     */
    lastDeltaTimestamp: Swift.Double
    /**
     * The time in seconds between the current and the previous delta values.
     */
    lastDeltaLatency: Swift.Double
}