export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * An object that encapsulates an action the user can perform on an action sheet or alert.
 */
export class CPAlertAction extends ObjectiveC.NSObject{
    /**
     * Creates an alert action with a title, style, and action handler.
     * @paramLabel title
     * @paramLabel style
     * @paramLabel handler
     */
    constructor(title: Swift.String, style: CarPlay.CPAlertAction.Style, handler: (param0: (CarPlay.CPAlertAction))=> void);
    /**
     * Creates an alert action with a title, style, and action handler.
     * @paramLabel title
     * @paramLabel color
     * @paramLabel handler
     */
    constructor(title: Swift.String, color: UIKit.UIColor, handler: (param0: (CarPlay.CPAlertAction))=> void);
    /**
     * The action button's title.
     */
    title: Swift.String
    /**
     * The display style for the action button.
     */
    style: CarPlay.CPAlertAction.Style
    /**
     * The closure that CarPlay invokes after the user taps the action button.
     */
    handler: (param0: (CarPlay.CPAlertAction))=> void
    color: UIKit.UIColor
}