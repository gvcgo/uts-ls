import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interaction that provides edit operations using a menu.
 */
export class UIEditMenuInteraction extends ObjectiveC.NSObject{
    /**
     * An object that customizes presentation of the menu and actions to display for an edit menu interaction.
     */
    delegate: UIKit.UIEditMenuInteractionDelegate
    /**
     * Initializes an edit menu interaction object with the delegate object you specify.
     * @paramLabel delegate
     */
    constructor(delegate: UIKit.UIEditMenuInteractionDelegate);
    /**
     * Presents an edit menu using the object you provide for configuration.
     * @paramLabel with
     */
    presentEditMenu(_with: UIKit.UIEditMenuConfiguration): void;
    /**
     * Dismiss the edit menu if present.
     */
    dismissMenu(): void;
    /**
     * Updates the actions an edit menu displays.
     */
    reloadVisibleMenu(): void;
    /**
     * Updates the position of the currently visible menu with an option to animate the action.
     * @paramLabel animated
     */
    updateVisibleMenuPosition(animated: Swift.Bool): void;
    /**
     * Returns the location of the user interaction in the specified view’s coordinate system.
     * @paramLabel in
     */
    location(_in: UIKit.UIView): CoreFoundation.CGPoint;
}