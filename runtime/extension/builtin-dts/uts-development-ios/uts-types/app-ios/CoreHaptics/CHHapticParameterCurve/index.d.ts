export * from "./ControlPoint"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';

/**
 * A curve that you send to a haptic pattern player to alter a property value gradually during playback.
 */
export class CHHapticParameterCurve extends ObjectiveC.NSObject{
    /**
     * The parameter ID defining the type of parameter that the curve represents.
     */
    parameterID: CoreHaptics.CHHapticDynamicParameter.ID
    /**
     * The time at which this parameter curve is applied, relative to the start time of the pattern.
     */
    relativeTime: Swift.Double
    /**
     * An array containing the curve's control points.
     */
    controlPoints: CoreHaptics.CHHapticParameterCurve.ControlPoint[]
    /**
     * Creates a parameter curve from its parameter ID, control points, and start time.
     * @paramLabel parameterID
     * @paramLabel controlPoints
     * @paramLabel relativeTime
     */
    constructor(parameterID: CoreHaptics.CHHapticDynamicParameter.ID, controlPoints: CoreHaptics.CHHapticParameterCurve.ControlPoint[], relativeTime: Swift.Double);
}