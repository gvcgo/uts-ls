import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * The common properties of inputs that switch between two or more positions.
 */
export interface GCSwitchPositionInput<GCSwitchPositionInput> extends NSObjectProtocol{
    /**
     * The block that the profile calls when the value of the switch changes.
     */
    positionDidChangeHandler: (param0: [GameController.GCPhysicalInputElement, GameController.GCSwitchPositionInput, Swift.Int])=> void
    /**
     * The position of the switch.
     */
    position: Swift.Int
    /**
     * The range of possible values for the switch.
     */
    positionRange: Foundation._NSRange
    /**
     * A Boolean value that indicates whether the position change is sequential.
     */
    isSequential: Swift.Bool
    /**
     * A Boolean value that indicates whether the position value wraps when it reaches the range’s minimum or maximum value.
     */
    canWrap: Swift.Bool
    /**
     * A timestamp for when the profile reports the last position.
     */
    lastPositionTimestamp: Swift.Double
    /**
     * The time in seconds between the current and previous positions.
     */
    lastPositionLatency: Swift.Double
}