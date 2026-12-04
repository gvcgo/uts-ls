import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A class that animates changes to views and allows the dynamic modification of those animations. 
 */
export class UIViewPropertyAnimator extends ObjectiveC.NSObject{
    /**
     * The information used to determine the timing curve for the animation.
     */
    timingParameters: UIKit.UITimingCurveProvider
    /**
     * The total duration (in seconds) of the main animations.
     */
    duration: Swift.Double
    /**
     * The delay (in seconds) after which the animations begin.
     */
    delay: Swift.Double
    /**
     * A Boolean value indicating whether views receive touch events while animations are running.
     */
    isUserInteractionEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether your app manages hit-testing while animations are in progress.
     */
    isManualHitTestingEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the animator is interruptible and can be paused or stopped.
     */
    isInterruptible: Swift.Bool
    /**
     * A Boolean value indicating whether a paused animation scrubs linearly or uses its specified timing information.
     */
    scrubsLinearly: Swift.Bool
    /**
     * A Boolean value that indicates whether a completed animation remains in the active state.
     */
    pausesOnCompletion: Swift.Bool
    /**
     * Initializes the animator object with a custom timing curve object.
     * @paramLabel duration
     * @paramLabel timingParameters
     */
    constructor(duration: Swift.Double, timingParameters: UIKit.UITimingCurveProvider);
    /**
     * Initializes the animator object with a custom timing curve object.
     * @paramLabel duration
     * @paramLabel curve
     * @paramLabel animations
     */
    constructor(duration: Swift.Double, curve: UIKit.UIView.AnimationCurve, animations: (param0: void)=> void);
    /**
     * Initializes the animator object with a custom timing curve object.
     * @paramLabel duration
     * @paramLabel controlPoint1
     * @paramLabel controlPoint2
     * @paramLabel animations
     */
    constructor(duration: Swift.Double, controlPoint1: CoreFoundation.CGPoint, controlPoint2: CoreFoundation.CGPoint, animations: (param0: void)=> void);
    /**
     * Initializes the animator object with a custom timing curve object.
     * @paramLabel duration
     * @paramLabel dampingRatio
     * @paramLabel animations
     */
    constructor(duration: Swift.Double, dampingRatio: CoreGraphics.CGFloat, animations: (param0: void)=> void);
    /**
     * Creates and returns an animator object that begins running its animations immediately.
     * @paramLabel withDuration
     * @paramLabel delay
     * @paramLabel options
     * @paramLabel animations
     * @paramLabel completion
     */
    static runningPropertyAnimator(withDuration: Swift.Double, delay: Swift.Double, options: UIKit.UIView.AnimationOptions, animations: (param0: void)=> void, completion: (param0: (UIKit.UIViewAnimatingPosition))=> void): UIViewPropertyAnimator;
    /**
     * Adds the specified animation block with a delay.
     * @paramLabel _
     * @paramLabel delayFactor
     */
    addAnimations(param1: (param0: void)=> void, delayFactor: CoreGraphics.CGFloat): void;
    /**
     * Adds the specified animation block with a delay.
     * @paramLabel _
     */
    addAnimations(param1: (param0: void)=> void): void;
    /**
     * Adds the specified completion block to the animator.
     * @paramLabel _
     */
    addCompletion(param1: (param0: (UIKit.UIViewAnimatingPosition))=> void): void;
    /**
     * Adds the specified completion block to the animator.
     */
    addCompletion(): UIKit.UIViewAnimatingPosition;
    /**
     * Adjusts the timing and duration of a paused animation.
     * @paramLabel withTimingParameters
     * @paramLabel durationFactor
     */
    continueAnimation(withTimingParameters: UIKit.UITimingCurveProvider, durationFactor: CoreGraphics.CGFloat): void;
    /**
     * Initializes the animator object with a custom timing curve object.
     */
    constructor();
}