import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * A continuous gesture recognizer that interprets panning gestures.
 */
export class UIPanGestureRecognizer extends UIKit.UIGestureRecognizer{
    /**
     * The minimum number of fingers that can touch the view for gesture recognition.
     */
    minimumNumberOfTouches: Swift.Int
    /**
     * The maximum number of fingers that can touch the view for gesture recognition.
     */
    maximumNumberOfTouches: Swift.Int
    /**
     * Interprets the pan gesture in the coordinate system of the specified view.
     * @paramLabel in
     */
    translation(_in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * Sets the translation value in the coordinate system of the specified view.
     * @paramLabel _
     * @paramLabel in
     */
    setTranslation(param1: CoreFoundation.CGPoint, _in: UIKit.UIView): void;
    /**
     * Interprets the velocity of the pan gesture in the coordinate system of the specified view.
     * @paramLabel in
     */
    velocity(_in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * A scroll type mask that enables recognition of scroll events.
     */
    allowedScrollTypesMask: UIKit.UIScrollTypeMask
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