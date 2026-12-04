import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that manages the transition animations and the presentation of view controllers onscreen.   
 */
export class UIPresentationController extends ObjectiveC.NSObject{
    /**
     * The view controller that is the starting point for the presentation.  
     */
    presentingViewController: UIKit.UIViewController
    /**
     * The view controller being presented.
     */
    presentedViewController: UIKit.UIViewController
    /**
     * The presentation style of the presented view controller.
     */
    presentationStyle: UIKit.UIModalPresentationStyle
    /**
     * The view in which the presentation occurs.
     */
    containerView: UIKit.UIView
    /**
     * The delegate object for managing adaptive presentations.
     */
    delegate: UIKit.UIAdaptivePresentationControllerDelegate
    /**
     * Initializes and returns a presentation controller for transitioning between the specified view controllers.
     * @paramLabel presentedViewController
     * @paramLabel presenting
     */
    constructor(presentedViewController: UIKit.UIViewController, presenting: UIKit.UIViewController);
    /**
     * Returns the presentation style to use when the presented view controller becomes horizontally compact.
     */
    adaptivePresentationStyle: UIKit.UIModalPresentationStyle
    /**
     * Returns the presentation style to use for the specified set of traits. 
     * @paramLabel for
     */
    adaptivePresentationStyle(_for: UIKit.UITraitCollection): UIKit.UIModalPresentationStyle;
    /**
     * Notifies the presentation controller that layout is about to begin on the views of the container view.
     */
    containerViewWillLayoutSubviews(): void;
    /**
     * Notifies the presentation controller that layout ended on the views of the container view.
     */
    containerViewDidLayoutSubviews(): void;
    /**
     * The view to be animated by the animator objects during a transition.
     */
    presentedView: UIKit.UIView
    /**
     * The frame rectangle to assign to the presented view at the end of the animations. 
     */
    frameOfPresentedViewInContainerView: CoreFoundation.CGRect
    /**
     * A Boolean value indicating whether the presentation covers the entire screen.
     */
    shouldPresentInFullscreen: Swift.Bool
    /**
     * A Boolean value indicating whether the presenting view controller’s view should be removed when the presentation animations finish.
     */
    shouldRemovePresentersView: Swift.Bool
    /**
     * Notifies the presentation controller that the presentation animations are about to start.
     */
    presentationTransitionWillBegin(): void;
    /**
     * Notifies the presentation controller that the presentation animations finished.
     * @paramLabel _
     */
    presentationTransitionDidEnd(param1: Swift.Bool): void;
    /**
     * Notifies the presentation controller that the dismissal animations are about to start.
     */
    dismissalTransitionWillBegin(): void;
    /**
     * Notifies the presentation controller that the dismissal animations finished.
     * @paramLabel _
     */
    dismissalTransitionDidEnd(param1: Swift.Bool): void;
    /**
     * Interface traits for the presented view controller, to use in place of traits from the iOS environment.
     */
    overrideTraitCollection: UIKit.UITraitCollection
}