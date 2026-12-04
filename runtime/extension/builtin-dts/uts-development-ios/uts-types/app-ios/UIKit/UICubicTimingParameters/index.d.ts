import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * The timing information for animations in the form of a cubic Bézier curve.
 */
export class UICubicTimingParameters extends ObjectiveC.NSObject{
    /**
     * The standard UIKit animation curve to use for timing.
     */
    animationCurve: UIKit.UIView.AnimationCurve
    /**
     * The first control point for the cubic Bézier curve.
     */
    controlPoint1: CoreFoundation.CGPoint
    /**
     * The second control point of the cubic Bézier curve.
     */
    controlPoint2: CoreFoundation.CGPoint
    /**
     * Creates a timing parameters object from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a timing parameters object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a timing parameters object from data in an unarchiver.
     * @paramLabel animationCurve
     */
    constructor(animationCurve: UIKit.UIView.AnimationCurve);
    /**
     * Creates a timing parameters object from data in an unarchiver.
     * @paramLabel controlPoint1
     * @paramLabel controlPoint2
     */
    constructor(controlPoint1: CoreFoundation.CGPoint, controlPoint2: CoreFoundation.CGPoint);
}