import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Queries and reevaluates the currently focused item.
 */
export class UIFocusSystem extends ObjectiveC.NSObject{
    /**
     * The item that’s currently focused.
     */
    focusedItem: UIKit.UIFocusItem
    /**
     * Retrieves a focus system object that contains the state information for the specified object.
     * @paramLabel for
     */
    constructor(_for: UIKit.UIFocusEnvironment);
    /**
     * Submits a request to update the focus state of the specified object.
     * @paramLabel to
     */
    requestFocusUpdate(to: UIKit.UIFocusEnvironment): void;
    /**
     * Forces the system to act on a pending focus update for the current environment.
     */
    updateFocusIfNeeded(): void;
    /**
     * The focus for the UI has been updated.
     */
    static didUpdateNotification: Foundation.NSNotification.Name
    /**
     * The focus failed to move to another item.
     */
    static movementDidFailNotification: Foundation.NSNotification.Name
    /**
     * Updates the context key.
     */
    static focusUpdateContextUserInfoKey: Swift.String
    /**
     * Updates the animation coordinator.
     */
    static animationCoordinatorUserInfoKey: Swift.String
    /**
     * Retrieves the focus system for the specified environment.
     * @paramLabel for
     */
    static focusSystem(_for: UIKit.UIFocusEnvironment): UIKit.UIFocusSystem;
}