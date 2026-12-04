import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SceneKit from 'SceneKit';

export class SCNAnimation extends ObjectiveC.NSObject{
    /**
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * @paramLabel caAnimation
     */
    constructor(caAnimation: QuartzCore.CAAnimation);
    duration: Swift.Double
    keyPath: Swift.String
    timingFunction: SceneKit.SCNTimingFunction
    blendInDuration: Swift.Double
    blendOutDuration: Swift.Double
    isRemovedOnCompletion: Swift.Bool
    isAppliedOnCompletion: Swift.Bool
    repeatCount: CoreGraphics.CGFloat
    autoreverses: Swift.Bool
    startDelay: Swift.Double
    timeOffset: Swift.Double
    fillsForward: Swift.Bool
    fillsBackward: Swift.Bool
    usesSceneTimeBase: Swift.Bool
    animationDidStart: (param0: [SceneKit.SCNAnimation, SceneKit.SCNAnimatable])=> void
    animationDidStop: (param0: [SceneKit.SCNAnimation, SceneKit.SCNAnimatable, Swift.Bool])=> void
    animationEvents: SceneKit.SCNAnimationEvent[]
    isAdditive: Swift.Bool
    isCumulative: Swift.Bool
    constructor();
}