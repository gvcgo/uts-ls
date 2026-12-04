import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An object that drives an interactive animation between one view controller and another.
 */
export class UIPercentDrivenInteractiveTransition extends ObjectiveC.NSObject{
    /**
     * The overall duration (in seconds) of the transition animation.
     */
    duration: CoreGraphics.CGFloat
    /**
     * The amount of the transition (specified as a percentage of the overall duration) that’s complete.
     */
    percentComplete: CoreGraphics.CGFloat
    /**
     * The speed of the transition animation.
     */
    completionSpeed: CoreGraphics.CGFloat
    /**
     * Indicates the animation completion curve for an interactive transition.
     */
    completionCurve: UIKit.UIView.AnimationCurve
    /**
     * The timing curve to use when driving the animations.
     */
    timingCurve: UIKit.UITimingCurveProvider
    /**
     * A Boolean value indicating whether the animations are interactive initially.
     */
    wantsInteractiveStart: Swift.Bool
    /**
     * Pauses an interruptible transition animation.
     */
    pause(): void;
    /**
     * Updates the completion percentage of the transition.
     * @paramLabel _
     */
    update(param1: CoreGraphics.CGFloat): void;
    /**
     * Notifies the system that user interactions canceled the transition.
     */
    cancel(): void;
    /**
     * Notifies the system that user interactions signaled the completion of the transition.
     */
    finish(): void;
    constructor();
}