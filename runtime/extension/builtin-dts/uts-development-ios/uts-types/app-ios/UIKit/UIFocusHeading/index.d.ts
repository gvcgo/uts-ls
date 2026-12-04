import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The general type of an event.
 */
export class UIFocusHeading{
    /**
     * Creates a focus heading structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The focus update is heading in the up direction.
     */
    static up: UIKit.UIFocusHeading
    /**
     * The focus update is heading in the down direction.
     */
    static down: UIKit.UIFocusHeading
    /**
     * The focus update is heading in the left direction.
     */
    static left: UIKit.UIFocusHeading
    /**
     * The focus update is heading in the right direction.
     */
    static right: UIKit.UIFocusHeading
    /**
     * The focus update is heading to the next item.
     */
    static next: UIKit.UIFocusHeading
    /**
     * The focus update is heading to the previous item.
     */
    static previous: UIKit.UIFocusHeading
    /**
     * The focus update is heading to the first item.
     */
    static first: UIKit.UIFocusHeading
    /**
     * The focus update is heading to the last item.
     */
    static last: UIKit.UIFocusHeading
}