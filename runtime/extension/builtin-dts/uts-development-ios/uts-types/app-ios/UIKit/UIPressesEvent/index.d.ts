import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An event that describes the state of a set of physical buttons that are available to the device, such as those on an associated remote or game controller.
 */
export class UIPressesEvent extends UIKit.UIEvent{
    /**
     * The state of all physical buttons in the event.
     */
    allPresses: Swift.Set<UIKit.UIPress>
    /**
     * Returns the state of all physical buttons in the event that are associated with a particular gesture recognizer.
     * @paramLabel for
     */
    presses(_for: UIKit.UIGestureRecognizer): Swift.Set<UIKit.UIPress>;
    constructor();
}