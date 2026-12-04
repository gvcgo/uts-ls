import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';

/**
 * The abstract superclass for animations in Core Animation. 
 */
export class CAAnimation extends ObjectiveC.NSObject{
    /**
     * Specifies the default value of the property with the specified key. 
     * @paramLabel forKey
     */
    static defaultValue(forKey: Swift.String): any;
    /**
     * Specifies whether the value of the property for a given key is archived.
     * @paramLabel forKey
     */
    shouldArchiveValue(forKey: Swift.String): Swift.Bool;
    /**
     * An optional timing function defining the pacing of the animation.
     */
    timingFunction: QuartzCore.CAMediaTimingFunction
    /**
     * Specifies the receiver’s delegate object.
     */
    delegate: QuartzCore.CAAnimationDelegate
    /**
     * Determines if the animation is removed from the target layer’s animations upon completion.
     */
    isRemovedOnCompletion: Swift.Bool
    preferredFrameRateRange: QuartzCore.CAFrameRateRange
    /**
     * Creates an animation from a SceneKit animation.
     */
    constructor();
}