import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * The methods for customizing the menu the interaction displays.
 */
export interface UIEditMenuInteractionDelegate<UIEditMenuInteractionDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate when the interaction is about to dismiss the menu.
     * @paramLabel _
     * @paramLabel menuFor
     * @paramLabel suggestedActions
     */
    editMenuInteraction<UIEditMenuInteractionDelegate>(param1: UIKit.UIEditMenuInteraction, menuFor: UIKit.UIEditMenuConfiguration, suggestedActions: UIKit.UIMenuElement[]): UIKit.UIMenu;
    /**
     * Informs the delegate when the interaction is about to dismiss the menu.
     * @paramLabel _
     * @paramLabel targetRectFor
     */
    editMenuInteraction<UIEditMenuInteractionDelegate>(param1: UIKit.UIEditMenuInteraction, targetRectFor: UIKit.UIEditMenuConfiguration): CoreFoundation.CGRect;
    /**
     * Informs the delegate when the interaction is about to dismiss the menu.
     * @paramLabel _
     * @paramLabel willPresentMenuFor
     * @paramLabel animator
     */
    editMenuInteraction<UIEditMenuInteractionDelegate>(param1: UIKit.UIEditMenuInteraction, willPresentMenuFor: UIKit.UIEditMenuConfiguration, animator: UIKit.UIEditMenuInteractionAnimating): void;
    /**
     * Informs the delegate when the interaction is about to dismiss the menu.
     * @paramLabel _
     * @paramLabel willDismissMenuFor
     * @paramLabel animator
     */
    editMenuInteraction<UIEditMenuInteractionDelegate>(param1: UIKit.UIEditMenuInteraction, willDismissMenuFor: UIKit.UIEditMenuConfiguration, animator: UIKit.UIEditMenuInteractionAnimating): void;
}