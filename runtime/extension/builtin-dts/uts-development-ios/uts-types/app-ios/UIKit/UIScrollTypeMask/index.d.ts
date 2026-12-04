import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A bit mask identifying the scroll type of a pan gesture.
 */
export class UIScrollTypeMask{
    /**
     * Creates a new scroll type mask from the raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    rawValue: Swift.Int
    /**
     * A discrete scroll type from a device, like a mouse.
     */
    static discrete: UIKit.UIScrollTypeMask
    /**
     * A continuous scroll type from a device, like a trackpad.
     */
    static continuous: UIKit.UIScrollTypeMask
    /**
     * A scroll type that’s either discrete or continuous.
     */
    static all: UIKit.UIScrollTypeMask
}