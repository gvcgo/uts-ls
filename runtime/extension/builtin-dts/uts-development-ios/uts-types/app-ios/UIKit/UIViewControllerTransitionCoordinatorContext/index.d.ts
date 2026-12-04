import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods that provides information about an in-progress view controller transition.
 */
export interface UIViewControllerTransitionCoordinatorContext<UIViewControllerTransitionCoordinatorContext> extends NSObjectProtocol{
    /**
     * A Boolean value indicating whether the transition is explicitly animated.
     */
    isAnimated: Swift.Bool
    /**
     * The presentation style to use for the transition.
     */
    presentationStyle: UIKit.UIModalPresentationStyle
    /**
     * A Boolean value indicating whether the transition started as an interactive transition.
     */
    initiallyInteractive: Swift.Bool
    /**
     * A Boolean value indicating whether the transition animations can be interrupted.
     */
    isInterruptible: Swift.Bool
    /**
     * A Boolean value indicating whether the transition is currently interactive.
     */
    isInteractive: Swift.Bool
    /**
     * A Boolean value indicating whether an interactive transition was canceled.
     */
    isCancelled: Swift.Bool
    /**
     * Returns the noninteractive duration of a transition.
     */
    transitionDuration: Swift.Double
    /**
     * Returns the percentage of completion for an interactive transition when it moves to its noninteractive phase.
     */
    percentComplete: CoreGraphics.CGFloat
    /**
     * Returns the starting velocity to use for any final animations.
     */
    completionVelocity: CoreGraphics.CGFloat
    /**
     * Returns the completion curve associated with the transition.
     */
    completionCurve: UIKit.UIView.AnimationCurve
    /**
     * Returns the view controllers involved in the transition.
     * @paramLabel forKey
     */
    viewController<UIViewControllerTransitionCoordinatorContext>(forKey: UIKit.UITransitionContextViewControllerKey): UIKit.UIViewController;
    /**
     * Returns the specified view involved in the transition.
     * @paramLabel forKey
     */
    view<UIViewControllerTransitionCoordinatorContext>(forKey: UIKit.UITransitionContextViewKey): UIKit.UIView;
    /**
     * Returns the view in which the transition takes place.
     */
    containerView: UIKit.UIView
    /**
     * Returns a transform indicating the amount of rotation being applied during the transition.
     */
    targetTransform: CoreFoundation.CGAffineTransform
}