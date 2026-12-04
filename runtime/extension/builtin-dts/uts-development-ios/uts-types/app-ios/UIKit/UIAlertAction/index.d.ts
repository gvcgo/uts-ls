export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An action that can be taken when the user taps a button in an alert.
 */
export class UIAlertAction extends ObjectiveC.NSObject{
    /**
     * Create and return an action with the specified title and behavior.
     * @paramLabel title
     * @paramLabel style
     * @paramLabel handler
     */
    constructor(title: Swift.String, style: UIKit.UIAlertAction.Style, handler: (param0: (UIKit.UIAlertAction))=> void);
    /**
     * The title of the action’s button.
     */
    title: Swift.String
    /**
     * The style that applies to the action’s button.
     */
    style: UIKit.UIAlertAction.Style
    /**
     * A Boolean value indicating whether the action is currently enabled.
     */
    isEnabled: Swift.Bool
    /**
     * Create and return an action with the specified title and behavior.
     */
    constructor();
}