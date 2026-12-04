import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A set of methods that provide contextual information for transition animations between view controllers.
 */
export interface UIViewControllerContextTransitioning<UIViewControllerContextTransitioning> extends NSObjectProtocol{
    /**
     * The view that acts as the superview for the views involved in the transition.
     */
    containerView: UIKit.UIView
    /**
     * A Boolean value indicating whether the transition should be animated.
     */
    isAnimated: Swift.Bool
    /**
     * A Boolean value indicating whether the transition is currently interactive. 
     */
    isInteractive: Swift.Bool
    /**
     * Returns a Boolean value indicating whether the transition was canceled.
     */
    transitionWasCancelled: Swift.Bool
    /**
     * Returns the presentation style for the view controller transition.
     */
    presentationStyle: UIKit.UIModalPresentationStyle
    /**
     * Updates the completion percentage of the transition.
     * @paramLabel _
     */
    updateInteractiveTransition<UIViewControllerContextTransitioning>(param1: CoreGraphics.CGFloat): void;
    /**
     * Notifies the system that user interactions signaled the completion of the transition.
     */
    finishInteractiveTransition<UIViewControllerContextTransitioning>(): void;
    /**
     * Notifies the system that user interactions canceled the transition.
     */
    cancelInteractiveTransition<UIViewControllerContextTransitioning>(): void;
    /**
     * Tells the system to pause the animations. 
     */
    pauseInteractiveTransition<UIViewControllerContextTransitioning>(): void;
    /**
     * Notifies the system that the transition animation is done.
     * @paramLabel _
     */
    completeTransition<UIViewControllerContextTransitioning>(param1: Swift.Bool): void;
    /**
     * Returns a view controller involved in the transition.
     * @paramLabel forKey
     */
    viewController<UIViewControllerContextTransitioning>(forKey: UIKit.UITransitionContextViewControllerKey): UIKit.UIViewController;
    /**
     * Returns the specified view involved in the transition.
     * @paramLabel forKey
     */
    view<UIViewControllerContextTransitioning>(forKey: UIKit.UITransitionContextViewKey): UIKit.UIView;
    /**
     * Returns a transform indicating the amount of rotation being applied during the transition.
     */
    targetTransform: CoreFoundation.CGAffineTransform
    /**
     * Returns the starting frame rectangle for the specified view controller’s view. 
     * @paramLabel for
     */
    initialFrame<UIViewControllerContextTransitioning>(_for: UIKit.UIViewController): CoreFoundation.CGRect;
    /**
     * Returns the ending frame rectangle for the specified view controller’s view.
     * @paramLabel for
     */
    finalFrame<UIViewControllerContextTransitioning>(_for: UIKit.UIViewController): CoreFoundation.CGRect;
}