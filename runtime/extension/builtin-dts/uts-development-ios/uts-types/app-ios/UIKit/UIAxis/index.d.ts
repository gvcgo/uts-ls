import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A structure that specifies the layout axes.
 */
export class UIAxis{
    /**
     * Creates an axis with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A value that represents the horizontal axis.
     */
    static horizontal: UIKit.UIAxis
    /**
     * A value that represents the vertical axis.
     */
    static vertical: UIKit.UIAxis
    /**
     * A value that represents both axes.
     */
    static both: UIKit.UIAxis
}