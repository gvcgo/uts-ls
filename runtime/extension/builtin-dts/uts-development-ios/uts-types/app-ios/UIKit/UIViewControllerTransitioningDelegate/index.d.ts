import * as UIKit from 'UIKit';

/**
 * A set of methods that vend objects used to manage a fixed-length or interactive transition between view controllers.
 */
export interface UIViewControllerTransitioningDelegate<UIViewControllerTransitioningDelegate> extends NSObjectProtocol{
    /**
     * Asks your delegate for the transition animator object to use when dismissing a view controller.
     * @paramLabel forPresented
     * @paramLabel presenting
     * @paramLabel source
     */
    animationController<UIViewControllerTransitioningDelegate>(forPresented: UIKit.UIViewController, presenting: UIKit.UIViewController, source: UIKit.UIViewController): UIKit.UIViewControllerAnimatedTransitioning;
    /**
     * Asks your delegate for the transition animator object to use when dismissing a view controller.
     * @paramLabel forDismissed
     */
    animationController<UIViewControllerTransitioningDelegate>(forDismissed: UIKit.UIViewController): UIKit.UIViewControllerAnimatedTransitioning;
    /**
     * Asks your delegate for the interactive animator object to use when presenting a view controller.
     * @paramLabel using
     */
    interactionControllerForPresentation<UIViewControllerTransitioningDelegate>(using: UIKit.UIViewControllerAnimatedTransitioning): UIKit.UIViewControllerInteractiveTransitioning;
    /**
     * Asks your delegate for the interactive animator object to use when dismissing a view controller.
     * @paramLabel using
     */
    interactionControllerForDismissal<UIViewControllerTransitioningDelegate>(using: UIKit.UIViewControllerAnimatedTransitioning): UIKit.UIViewControllerInteractiveTransitioning;
    /**
     * Asks your delegate for the custom presentation controller to use for managing the view hierarchy when presenting a view controller.
     * @paramLabel forPresented
     * @paramLabel presenting
     * @paramLabel source
     */
    presentationController<UIViewControllerTransitioningDelegate>(forPresented: UIKit.UIViewController, presenting: UIKit.UIViewController, source: UIKit.UIViewController): UIKit.UIPresentationController;
}