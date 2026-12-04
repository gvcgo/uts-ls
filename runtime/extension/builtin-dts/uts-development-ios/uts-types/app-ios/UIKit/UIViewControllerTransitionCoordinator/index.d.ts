import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods that provides support for animations associated with a view controller transition.
 */
export interface UIViewControllerTransitionCoordinator<UIViewControllerTransitionCoordinator> extends UIViewControllerTransitionCoordinatorContext, NSObjectProtocol{
    /**
     * Runs the specified animations at the same time as the view controller transition animations.
     * @paramLabel alongsideTransition
     * @paramLabel completion
     */
    animate<UIViewControllerTransitionCoordinator>(alongsideTransition: (param0: (UIKit.UIViewControllerTransitionCoordinatorContext))=> void, completion: (param0: (UIKit.UIViewControllerTransitionCoordinatorContext))=> void): Swift.Bool;
    /**
     * Runs the specified animations in a view that’s outside of the designated container view.
     * @paramLabel in
     * @paramLabel animation
     * @paramLabel completion
     */
    animateAlongsideTransition<UIViewControllerTransitionCoordinator>(_in: UIKit.UIView, animation: (param0: (UIKit.UIViewControllerTransitionCoordinatorContext))=> void, completion: (param0: (UIKit.UIViewControllerTransitionCoordinatorContext))=> void): Swift.Bool;
    /**
     * Registers a block to be executed when a transition changes from interactive to non-interactive.
     * @paramLabel _
     */
    notifyWhenInteractionEnds<UIViewControllerTransitionCoordinator>(param1: (param0: (UIKit.UIViewControllerTransitionCoordinatorContext))=> void): void;
    /**
     * Registers a block to be executed when a transition changes from interactive to non-interactive.
     * @paramLabel _
     */
    notifyWhenInteractionChanges<UIViewControllerTransitionCoordinator>(param1: (param0: (UIKit.UIViewControllerTransitionCoordinatorContext))=> void): void;
}