import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

export class SCNAnimationPlayer extends ObjectiveC.NSObject{
    /**
     * @paramLabel animation
     */
    constructor(animation: SceneKit.SCNAnimation);
    animation: SceneKit.SCNAnimation
    speed: CoreGraphics.CGFloat
    blendFactor: CoreGraphics.CGFloat
    paused: Swift.Bool
    play(): void;
    stop(): void;
    /**
     * @paramLabel withBlendOutDuration
     */
    stop(withBlendOutDuration: Swift.Double): void;
    constructor();
}