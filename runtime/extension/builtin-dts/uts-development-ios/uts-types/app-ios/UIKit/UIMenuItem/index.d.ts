import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A custom item in the editing menu managed by the menu controller.
 */
export class UIMenuItem extends ObjectiveC.NSObject{
    /**
     * Creates and returns a menu-item object initialized with the given title and action.
     * @paramLabel title
     * @paramLabel action
     */
    constructor(title: Swift.String, action: ObjectiveC.Selector);
    /**
     * The title of the menu item.
     */
    title: Swift.String
    /**
     * A selector identifying the method of the responder object to invoke for handling of the menu command.
     */
    action: ObjectiveC.Selector
    /**
     * Creates and returns a menu-item object initialized with the given title and action.
     */
    constructor();
}