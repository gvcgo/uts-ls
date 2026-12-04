export * from "./EffectType"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that maps the horizontal or vertical tilt of a device to values that you specify so that UIKit can apply those values to your views. 
 */
export class UIInterpolatingMotionEffect extends UIKit.UIMotionEffect{
    /**
     * Creates a motion effect from data in an unarchiver.
     * @paramLabel keyPath
     * @paramLabel type
     */
    constructor(keyPath: Swift.String, type: UIKit.UIInterpolatingMotionEffect.EffectType);
    /**
     * Creates a motion effect from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The key path you want to modify on the view.
     */
    keyPath: Swift.String
    /**
     * The tilt direction to monitor.
     */
    type: UIKit.UIInterpolatingMotionEffect.EffectType
    /**
     * The value that maps to the minimum viewer offset.
     */
    minimumRelativeValue: any
    /**
     * The value that maps to the maximum viewer offset.
     */
    maximumRelativeValue: any
    /**
     * Creates a motion effect from data in an unarchiver.
     */
    constructor();
}