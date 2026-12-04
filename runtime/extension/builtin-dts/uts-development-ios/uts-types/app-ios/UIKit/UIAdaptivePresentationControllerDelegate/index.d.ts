import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A set of methods that, in conjunction with a presentation controller, determine how to respond to trait changes in your app.
 */
export interface UIAdaptivePresentationControllerDelegate<UIAdaptivePresentationControllerDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate for the new presentation style to use. 
     * @paramLabel for
     */
    adaptivePresentationStyle<UIAdaptivePresentationControllerDelegate>(_for: UIKit.UIPresentationController): UIKit.UIModalPresentationStyle;
    /**
     * Asks the delegate for the new presentation style to use. 
     * @paramLabel for
     * @paramLabel traitCollection
     */
    adaptivePresentationStyle<UIAdaptivePresentationControllerDelegate>(_for: UIKit.UIPresentationController, traitCollection: UIKit.UITraitCollection): UIKit.UIModalPresentationStyle;
    /**
     * Provides an opportunity to configure the adaptive presentation controller after an adaptivity change.
     * @paramLabel _
     * @paramLabel prepare
     */
    presentationController<UIAdaptivePresentationControllerDelegate>(param1: UIKit.UIPresentationController, prepare: UIKit.UIPresentationController): void;
    /**
     * Provides an opportunity to configure the adaptive presentation controller after an adaptivity change.
     * @paramLabel _
     * @paramLabel viewControllerForAdaptivePresentationStyle
     */
    presentationController<UIAdaptivePresentationControllerDelegate>(param1: UIKit.UIPresentationController, viewControllerForAdaptivePresentationStyle: UIKit.UIModalPresentationStyle): UIKit.UIViewController;
    /**
     * Provides an opportunity to configure the adaptive presentation controller after an adaptivity change.
     * @paramLabel _
     * @paramLabel willPresentWithAdaptiveStyle
     * @paramLabel transitionCoordinator
     */
    presentationController<UIAdaptivePresentationControllerDelegate>(param1: UIKit.UIPresentationController, willPresentWithAdaptiveStyle: UIKit.UIModalPresentationStyle, transitionCoordinator: UIKit.UIViewControllerTransitionCoordinator): void;
    /**
     * Asks the delegate for permission to dismiss the presentation.
     * @paramLabel _
     */
    presentationControllerShouldDismiss<UIAdaptivePresentationControllerDelegate>(param1: UIKit.UIPresentationController): Swift.Bool;
    /**
     * Notifies the delegate before a presentation is dismissed.
     * @paramLabel _
     */
    presentationControllerWillDismiss<UIAdaptivePresentationControllerDelegate>(param1: UIKit.UIPresentationController): void;
    /**
     * Notifies the delegate after a presentation is dismissed.
     * @paramLabel _
     */
    presentationControllerDidDismiss<UIAdaptivePresentationControllerDelegate>(param1: UIKit.UIPresentationController): void;
    /**
     * Notifies the delegate that a user-initiated attempt to dismiss a view was prevented.
     * @paramLabel _
     */
    presentationControllerDidAttemptToDismiss<UIAdaptivePresentationControllerDelegate>(param1: UIKit.UIPresentationController): void;
}