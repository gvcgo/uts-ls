import * as ObjectiveC from 'ObjectiveC';
import * as CoreHaptics from 'CoreHaptics';
import * as Swift from 'Swift';

export namespace CHHapticParameterCurve{
    /**
     * A single control point in a parameter curve.
     */
    export class ControlPoint extends ObjectiveC.NSObject{
        /**
         * The time at which the associated parameter reaches this value, relative to the start time of the parameter curve.
         */
        relativeTime: Swift.Double
        /**
         * The parameter value of the point.
         */
        value: Swift.Float
        /**
         * Creates a control point from its time and value.
         * @paramLabel relativeTime
         * @paramLabel value
         */
        constructor(relativeTime: Swift.Double, value: Swift.Float);
    }
}