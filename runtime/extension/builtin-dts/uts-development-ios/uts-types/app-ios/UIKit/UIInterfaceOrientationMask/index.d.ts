import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that specify a view controller’s supported interface orientations.
 */
export class UIInterfaceOrientationMask{
    /**
     * Creates a new instance with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The view controller supports a portrait interface orientation.
     */
    static portrait: UIKit.UIInterfaceOrientationMask
    /**
     * The view controller supports a landscape-left interface orientation.
     */
    static landscapeLeft: UIKit.UIInterfaceOrientationMask
    /**
     * The view controller supports a landscape-right interface orientation.
     */
    static landscapeRight: UIKit.UIInterfaceOrientationMask
    /**
     * The view controller supports an upside-down portrait interface orientation.
     */
    static portraitUpsideDown: UIKit.UIInterfaceOrientationMask
    /**
     * The view controller supports both landscape-left and landscape-right interface orientation.
     */
    static landscape: UIKit.UIInterfaceOrientationMask
    /**
     * The view controller supports all interface orientations.
     */
    static all: UIKit.UIInterfaceOrientationMask
    /**
     * The view controller supports all but the upside-down portrait interface orientation.
     */
    static allButUpsideDown: UIKit.UIInterfaceOrientationMask
}