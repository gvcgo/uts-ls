export * from "./EventType"
export * from "./ParameterID"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';

/**
 * An object that describes a single haptic or audio event.
 */
export class CHHapticEvent extends ObjectiveC.NSObject{
    /**
     * The type of the haptic event.
     */
    type: CoreHaptics.CHHapticEvent.EventType
    /**
     * An array of event parameters, possibly empty.
     */
    eventParameters: CoreHaptics.CHHapticEventParameter[]
    /**
     * The start time of the event, relative to other events in the same pattern.
     */
    relativeTime: Swift.Double
    /**
     * The duration of the haptic event.
     */
    duration: Swift.Double
    /**
     * Initializes a haptic event of the specified type, parameters, start time, and duration.
     * @paramLabel eventType
     * @paramLabel parameters
     * @paramLabel relativeTime
     */
    constructor(eventType: CoreHaptics.CHHapticEvent.EventType, parameters: CoreHaptics.CHHapticEventParameter[], relativeTime: Swift.Double);
    /**
     * Initializes a haptic event of the specified type, parameters, start time, and duration.
     * @paramLabel eventType
     * @paramLabel parameters
     * @paramLabel relativeTime
     * @paramLabel duration
     */
    constructor(eventType: CoreHaptics.CHHapticEvent.EventType, parameters: CoreHaptics.CHHapticEventParameter[], relativeTime: Swift.Double, duration: Swift.Double);
    /**
     * Initializes a haptic event of the specified type, parameters, start time, and duration.
     * @paramLabel audioResourceID
     * @paramLabel parameters
     * @paramLabel relativeTime
     */
    constructor(audioResourceID: Swift.Int, parameters: CoreHaptics.CHHapticEventParameter[], relativeTime: Swift.Double);
    /**
     * Initializes a haptic event of the specified type, parameters, start time, and duration.
     * @paramLabel audioResourceID
     * @paramLabel parameters
     * @paramLabel relativeTime
     * @paramLabel duration
     */
    constructor(audioResourceID: Swift.Int, parameters: CoreHaptics.CHHapticEventParameter[], relativeTime: Swift.Double, duration: Swift.Double);
}