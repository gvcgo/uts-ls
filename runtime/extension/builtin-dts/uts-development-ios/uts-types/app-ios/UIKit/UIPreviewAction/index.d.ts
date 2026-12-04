export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A preview action, or 
, that displays below a peek when a user swipes the peek upward.
 */
export class UIPreviewAction extends ObjectiveC.NSObject{
    /**
     * The block called when the peek quick action is selected by the user.
     */
    handler: (param0: [UIKit.UIPreviewActionItem, UIKit.UIViewController])=> void
    /**
     * Creates a peek quick action using a specified title, style, and handler.
     * @paramLabel title
     * @paramLabel style
     * @paramLabel handler
     */
    constructor(title: Swift.String, style: UIKit.UIPreviewAction.Style, handler: (param0: [UIKit.UIPreviewAction, UIKit.UIViewController])=> void);
    /**
     * Creates a peek quick action using a specified title, style, and handler.
     */
    constructor();
}