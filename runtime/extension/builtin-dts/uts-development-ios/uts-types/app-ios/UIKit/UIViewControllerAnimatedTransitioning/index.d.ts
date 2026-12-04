import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods for implementing the animations for a custom view controller transition.
 */
export interface UIViewControllerAnimatedTransitioning<UIViewControllerAnimatedTransitioning> extends NSObjectProtocol{
    /**
     * Asks your animator object for the duration (in seconds) of the transition animation.
     * @paramLabel using
     */
    transitionDuration<UIViewControllerAnimatedTransitioning>(using: UIKit.UIViewControllerContextTransitioning): Swift.Double;
    /**
     * Tells your animator object to perform the transition animations.
     * @paramLabel using
     */
    animateTransition<UIViewControllerAnimatedTransitioning>(using: UIKit.UIViewControllerContextTransitioning): void;
    /**
     * Returns the interruptible animator to use during the transition.
     * @paramLabel using
     */
    interruptibleAnimator<UIViewControllerAnimatedTransitioning>(using: UIKit.UIViewControllerContextTransitioning): UIKit.UIViewImplicitlyAnimating;
    /**
     * Tells your animator object that the transition animations have finished. 
     * @paramLabel _
     */
    animationEnded<UIViewControllerAnimatedTransitioning>(param1: Swift.Bool): void;
}