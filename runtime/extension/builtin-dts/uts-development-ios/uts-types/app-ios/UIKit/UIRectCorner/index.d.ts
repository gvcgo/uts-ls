import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The corners of a rectangle.
 */
export class UIRectCorner{
    /**
     * Creates a structure that represents the corners of a rectangle.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The top-left corner of the rectangle.
     */
    static topLeft: UIKit.UIRectCorner
    /**
     * The top-right corner of the rectangle.
     */
    static topRight: UIKit.UIRectCorner
    /**
     * The bottom-left corner of the rectangle.
     */
    static bottomLeft: UIKit.UIRectCorner
    /**
     * The bottom-right corner of the rectangle.
     */
    static bottomRight: UIKit.UIRectCorner
    /**
     * All corners of the rectangle.
     */
    static allCorners: UIKit.UIRectCorner
}