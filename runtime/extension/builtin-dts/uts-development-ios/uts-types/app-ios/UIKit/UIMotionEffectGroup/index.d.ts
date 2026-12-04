import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A collection of motion effects that you want to apply to a view at the same time.
 */
export class UIMotionEffectGroup extends UIKit.UIMotionEffect{
    /**
     * An array of motion effect objects to apply as a group to the view.
     */
    motionEffects: UIKit.UIMotionEffect[]
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}