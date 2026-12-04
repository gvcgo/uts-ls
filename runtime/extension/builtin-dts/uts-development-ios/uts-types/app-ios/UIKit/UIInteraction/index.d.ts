import * as UIKit from 'UIKit';

/**
 * The protocol that an interaction implements to access the view that owns it.
 */
export interface UIInteraction<UIInteraction> extends NSObjectProtocol{
    /**
     * The view that owns the interaction.
     */
    view: UIKit.UIView
    /**
     * Tells the interaction that a view will add or remove it from the view's interactions array.
     * @paramLabel to
     */
    willMove<UIInteraction>(to: UIKit.UIView): void;
    /**
     * Tells the interaction that a view added or removed it from the view's interactions array.
     * @paramLabel to
     */
    didMove<UIInteraction>(to: UIKit.UIView): void;
}