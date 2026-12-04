export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A single action to present when the user swipes horizontally in a table row.
 */
export class UITableViewRowAction extends ObjectiveC.NSObject{
    /**
     * Creates and returns a new table view row action object.
     * @paramLabel style
     * @paramLabel title
     * @paramLabel handler
     */
    constructor(style: UIKit.UITableViewRowAction.Style, title: Swift.String, handler: (param0: [UIKit.UITableViewRowAction, Foundation.IndexPath])=> void);
    /**
     * The style applied to the action button.
     */
    style: UIKit.UITableViewRowAction.Style
    /**
     * The title of the action button.
     */
    title: Swift.String
    /**
     * The background color of the action button.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The visual effect to apply to the button.
     */
    backgroundEffect: UIKit.UIVisualEffect
    /**
     * Creates and returns a new table view row action object.
     */
    constructor();
}