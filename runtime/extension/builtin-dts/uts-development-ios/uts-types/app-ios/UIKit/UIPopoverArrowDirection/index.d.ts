import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants for specifying the direction of the popover arrow.
 */
export class UIPopoverArrowDirection{
    /**
     * Creates a popover arrow direction with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An arrow that points upward.
     */
    static up: UIKit.UIPopoverArrowDirection
    /**
     * An arrow that points downward.
     */
    static down: UIKit.UIPopoverArrowDirection
    /**
     * An arrow that points toward the left.
     */
    static left: UIKit.UIPopoverArrowDirection
    /**
     * An arrow that points toward the right.
     */
    static right: UIKit.UIPopoverArrowDirection
    /**
     * An arrow that points in any direction.
     */
    static any: UIKit.UIPopoverArrowDirection
    /**
     * The status of the arrow is currently unknown.
     */
    static unknown: UIKit.UIPopoverArrowDirection
}