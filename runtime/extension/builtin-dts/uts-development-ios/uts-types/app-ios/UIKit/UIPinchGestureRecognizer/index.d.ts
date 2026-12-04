import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A continuous gesture recognizer that interprets pinching gestures involving two touches.
 */
export class UIPinchGestureRecognizer extends UIKit.UIGestureRecognizer{
    /**
     * The scale factor relative to the points of the two touches in screen coordinates.
     */
    scale: CoreGraphics.CGFloat
    /**
     * The velocity of the pinch in scale factor per second.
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