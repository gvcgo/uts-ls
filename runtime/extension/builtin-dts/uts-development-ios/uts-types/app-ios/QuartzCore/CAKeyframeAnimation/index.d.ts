import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An object that provides keyframe animation capabilities for a layer object. 
 */
export class CAKeyframeAnimation extends QuartzCore.CAPropertyAnimation{
    /**
     * An array of objects that specify the keyframe values to use for the animation.
     */
    values: any[]
    /**
     * The path for a point-based property to follow.
     */
    path: CoreGraphics.CGPath
    /**
     * An optional array of 
 objects that define the time at which to apply a given keyframe segment.
     */
    keyTimes: Foundation.NSNumber[]
    /**
     * An optional array of 
 objects that define the pacing for each keyframe segment.
     */
    timingFunctions: QuartzCore.CAMediaTimingFunction[]
    /**
     * Specifies how intermediate keyframe values are calculated by the receiver.
     */
    calculationMode: QuartzCore.CAAnimationCalculationMode
    /**
     * An array of 
 objects that define the tightness of the curve. 
     */
    tensionValues: Foundation.NSNumber[]
    /**
     * An array of 
 objects that define the sharpness of the timing curve’s corners.
     */
    continuityValues: Foundation.NSNumber[]
    /**
     * An array of 
 objects that define the position of the curve relative to a control point.
     */
    biasValues: Foundation.NSNumber[]
    /**
     * Determines whether objects animating along the path rotate to match the path tangent.
     */
    rotationMode: QuartzCore.CAAnimationRotationMode
    /**
     * @paramLabel keyPath
     */
    constructor(keyPath: Swift.String);
    constructor();
}