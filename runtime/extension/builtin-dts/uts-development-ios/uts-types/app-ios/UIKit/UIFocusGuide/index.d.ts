import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object that exposes nonview areas as focusable. 
 */
export class UIFocusGuide extends UIKit.UILayoutGuide{
    /**
     * A Boolean value that indicates whether the guide is focusable.
     */
    isEnabled: Swift.Bool
    /**
     * An array of focus environments to which the guide directs focus, ordered by priority.
     */
    preferredFocusEnvironments: 
    /**
     * The view that the focus will be redirected to if this guide is focused.
     */
    preferredFocusedView: UIKit.UIView
    constructor();
}