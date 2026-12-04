import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A set of methods that enable an object (such as a navigation controller) to drive a view controller transition.
 */
export interface UIViewControllerInteractiveTransitioning<UIViewControllerInteractiveTransitioning> extends NSObjectProtocol{
    /**
     * Called when the system needs to set up the interactive portions of a view controller transition and start the animations.
     * @paramLabel _
     */
    startInteractiveTransition<UIViewControllerInteractiveTransitioning>(param1: UIKit.UIViewControllerContextTransitioning): void;
    /**
     * Called when the system needs the speed at which to complete an interactive transition, after the interactive portion is finished.
     */
    completionSpeed: CoreGraphics.CGFloat
    /**
     * Called when the system needs the animation completion curve for an interactive view controller transition.
     */
    completionCurve: UIKit.UIView.AnimationCurve
    /**
     * A Boolean value indicating whether the transition is interactive when it starts.
     */
    wantsInteractiveStart: Swift.Bool
}