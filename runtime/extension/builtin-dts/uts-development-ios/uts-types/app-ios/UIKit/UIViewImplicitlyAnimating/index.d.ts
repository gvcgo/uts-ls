import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An interface for modifying an animation while it’s running.
 */
export interface UIViewImplicitlyAnimating<UIViewImplicitlyAnimating> extends UIViewAnimating, NSObjectProtocol{
    /**
     * Adds the specified animation block to the animator with a delay.
     * @paramLabel _
     * @paramLabel delayFactor
     */
    addAnimations<UIViewImplicitlyAnimating>(param1: (param0: void)=> void, delayFactor: CoreGraphics.CGFloat): void;
    /**
     * Adds the specified animation block to the animator with a delay.
     * @paramLabel _
     */
    addAnimations<UIViewImplicitlyAnimating>(param1: (param0: void)=> void): void;
    /**
     * Adds the specified completion block to the animator.
     * @paramLabel _
     */
    addCompletion<UIViewImplicitlyAnimating>(param1: (param0: (UIKit.UIViewAnimatingPosition))=> void): void;
    /**
     * Adds the specified completion block to the animator.
     */
    addCompletion<UIViewImplicitlyAnimating>(): UIKit.UIViewAnimatingPosition;
    /**
     * Adjusts the final timing and duration of a paused animation.
     * @paramLabel withTimingParameters
     * @paramLabel durationFactor
     */
    continueAnimation<UIViewImplicitlyAnimating>(withTimingParameters: UIKit.UITimingCurveProvider, durationFactor: CoreGraphics.CGFloat): void;
}