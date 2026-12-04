import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A continuous gesture recognizer that interprets rotation gestures involving two touches.
 */
export class UIRotationGestureRecognizer extends UIKit.UIGestureRecognizer{
    /**
     * The rotation of the gesture in radians.
     */
    rotation: CoreGraphics.CGFloat
    /**
     * The velocity of the rotation gesture in radians per second.
     */
    velocity: CoreGraphics.CGFloat
    /**
     * @paramLabel target
     * @paramLabel action
     */
    constructor(target: any, action: ObjectiveC.Selector);
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}