import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A continuous gesture recognizer that interprets long-press gestures.
 */
export class UILongPressGestureRecognizer extends UIKit.UIGestureRecognizer{
    /**
     * The number of taps on the view necessary for gesture recognition.
     */
    numberOfTapsRequired: Swift.Int
    /**
     * The number of fingers that must touch the view for gesture recognition.
     */
    numberOfTouchesRequired: Swift.Int
    /**
     * The minimum time that the user must press on the view for the gesture to be recognized.
     */
    minimumPressDuration: Swift.Double
    /**
     * The maximum movement of the fingers on the view before the gesture fails.
     */
    allowableMovement: CoreGraphics.CGFloat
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