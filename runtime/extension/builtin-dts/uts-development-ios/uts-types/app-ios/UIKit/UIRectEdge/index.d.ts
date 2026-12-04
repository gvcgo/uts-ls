import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that specify the edges of a rectangle.
 */
export class UIRectEdge{
    /**
     * Creates an edges structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The top edge of the rectangle.
     */
    static top: UIKit.UIRectEdge
    /**
     * The left edge of the rectangle.
     */
    static left: UIKit.UIRectEdge
    /**
     * The bottom edge of the rectangle.
     */
    static bottom: UIKit.UIRectEdge
    /**
     * The right edge of the rectangle.
     */
    static right: UIKit.UIRectEdge
    /**
     * All edges of the rectangle.
     */
    static all: UIKit.UIRectEdge
}