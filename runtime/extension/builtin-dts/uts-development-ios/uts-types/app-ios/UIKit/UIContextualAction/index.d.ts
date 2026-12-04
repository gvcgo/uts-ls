export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An action to display when the user swipes a table row.
 */
export class UIContextualAction extends ObjectiveC.NSObject{
    /**
     * Creates a new contextual action with the specified title and handler.
     * @paramLabel style
     * @paramLabel title
     * @paramLabel handler
     */
    constructor(style: UIKit.UIContextualAction.Style, title: Swift.String, handler: (param0: [UIKit.UIContextualAction, UIKit.UIView, (param0: (Swift.Bool))=> void])=> void);
    /**
     * The style that applies to the action button.
     */
    style: UIKit.UIContextualAction.Style
    /**
     * The handler block to execute when the user selects the action.
     */
    handler: (param0: [UIKit.UIContextualAction, UIKit.UIView, (param0: (Swift.Bool))=> void])=> void
    /**
     * The title displayed on the action button.
     */
    title: Swift.String
    /**
     * The background color of the action button.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The image to display in the action button.
     */
    image: UIKit.UIImage
    /**
     * Creates a new contextual action with the specified title and handler.
     */
    constructor();
}