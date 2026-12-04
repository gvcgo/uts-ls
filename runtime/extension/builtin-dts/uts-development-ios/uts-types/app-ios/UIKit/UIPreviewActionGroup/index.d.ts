import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A group of one or more child quick actions, each an instance of the preview action class.
 */
export class UIPreviewActionGroup extends ObjectiveC.NSObject{
    /**
     * Creates a peek quick action group using a specified title, style, and array of peek quick actions.
     * @paramLabel title
     * @paramLabel style
     * @paramLabel actions
     */
    constructor(title: Swift.String, style: UIKit.UIPreviewAction.Style, actions: UIKit.UIPreviewAction[]);
    /**
     * Creates a peek quick action group using a specified title, style, and array of peek quick actions.
     */
    constructor();
}