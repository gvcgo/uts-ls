import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A container for a closure to be executed at a specific time during playback of an animation.
 */
export class SCNAnimationEvent extends ObjectiveC.NSObject{
    /**
     * Creates an animation event.
     * @paramLabel keyTime
     * @paramLabel block
     */
    constructor(keyTime: CoreGraphics.CGFloat, block: (param0: [SceneKit.SCNAnimationProtocol, any, Swift.Bool])=> void);
    /**
     * Creates an animation event.
     */
    constructor();
}