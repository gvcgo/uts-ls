import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The common properties of inputs that provide absolute values along an axis with a fixed origin.
 */
export interface GCAxisInput<GCAxisInput> extends NSObjectProtocol{
    /**
     * The block that the input object calls when the value changes.
     */
    valueDidChangeHandler: (param0: [GameController.GCPhysicalInputElement, GameController.GCAxisInput, Swift.Float])=> void
    /**
     * The value along the axis, in unit coordinates.
     */
    value: Swift.Float
    /**
     * A Boolean value that indicates whether the input provides analog values.
     */
    isAnalog: Swift.Bool
    /**
     * A Boolean value that indicates whether the value wraps when it reaches the range’s minimum or maximum value.
     */
    canWrap: Swift.Bool
    /**
     * The time of the most recent value change.
     */
    lastValueTimestamp: Swift.Double
    /**
     * The time in seconds between the last value change and the current time.
     */
    lastValueLatency: Swift.Double
}