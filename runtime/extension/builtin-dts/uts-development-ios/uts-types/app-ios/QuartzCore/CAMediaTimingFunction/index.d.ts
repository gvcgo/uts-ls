import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';

/**
 * A function that defines the pacing of an animation as a timing curve. 
 */
export class CAMediaTimingFunction extends ObjectiveC.NSObject{
    /**
     * Returns an initialized timing function modeled as a cubic Bézier curve using the specified control points.
     * @paramLabel name
     */
    constructor(name: QuartzCore.CAMediaTimingFunctionName);
    /**
     * Returns an initialized timing function modeled as a cubic Bézier curve using the specified control points.
     * @paramLabel controlPoints
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     */
    constructor(controlPoints: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float);
    /**
     * Returns the control point for the specified index.
     * @paramLabel at
     * @paramLabel values
     */
    getControlPoint(at: Swift.Int, values: Swift.UnsafeMutablePointer<Swift.Float>): void;
    /**
     * Returns an initialized timing function modeled as a cubic Bézier curve using the specified control points.
     */
    constructor();
}