export * from "./ID"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';

/**
 * A value that you send to a haptic pattern player to alter a property value during playback.
 */
export class CHHapticDynamicParameter extends ObjectiveC.NSObject{
    /**
     * The dynamic parameter ID defining the type of parameter being modified.
     */
    parameterID: CoreHaptics.CHHapticDynamicParameter.ID
    /**
     * The value of the dynamic parameter.
     */
    value: Swift.Float
    /**
     * The time at which this dynamic parameter is applied, relative to the start time of the pattern.
     */
    relativeTime: Swift.Double
    /**
     * Creates a dynamic parameter from its ID, value, and start time.
     * @paramLabel parameterID
     * @paramLabel value
     * @paramLabel relativeTime
     */
    constructor(parameterID: CoreHaptics.CHHapticDynamicParameter.ID, value: Swift.Float, relativeTime: Swift.Double);
}