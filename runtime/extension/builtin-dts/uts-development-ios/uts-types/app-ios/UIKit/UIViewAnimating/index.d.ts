import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interface for implementing custom animator objects.
 */
export interface UIViewAnimating<UIViewAnimating> extends NSObjectProtocol{
    /**
     * The current state of the animation.
     */
    state: UIKit.UIViewAnimatingState
    /**
     * A Boolean value indicating whether the animation is currently running.
     */
    isRunning: Swift.Bool
    /**
     * A Boolean value indicating whether the animation is running in the reverse direction.
     */
    isReversed: Swift.Bool
    /**
     * The completion percentage of the animation.
     */
    fractionComplete: CoreGraphics.CGFloat
    /**
     * Starts the animation after the specified delay.
     */
    startAnimation<UIViewAnimating>(): void;
    /**
     * Starts the animation after the specified delay.
     * @paramLabel afterDelay
     */
    startAnimation<UIViewAnimating>(afterDelay: Swift.Double): void;
    /**
     * Pauses a running animation at its current position.
     */
    pauseAnimation<UIViewAnimating>(): void;
    /**
     * Stops the animations at their current positions.
     * @paramLabel _
     */
    stopAnimation<UIViewAnimating>(param1: Swift.Bool): void;
    /**
     * Finishes the animations and returns the animator to the inactive state. 
     * @paramLabel at
     */
    finishAnimation<UIViewAnimating>(at: UIKit.UIViewAnimatingPosition): void;
}