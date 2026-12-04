import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * The timing information for animations that mimics the behavior of a spring.
 */
export class UISpringTimingParameters extends ObjectiveC.NSObject{
    /**
     * The target property’s rate of change at the start of a spring animation, enabling a smooth transition into the animation.
     */
    initialVelocity: CoreFoundation.CGVector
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
     * @paramLabel dampingRatio
     * @paramLabel initialVelocity
     */
    constructor(dampingRatio: CoreGraphics.CGFloat, initialVelocity: CoreFoundation.CGVector);
    /**
     * Creates a timing parameters object from data in an unarchiver.
     * @paramLabel mass
     * @paramLabel stiffness
     * @paramLabel damping
     * @paramLabel initialVelocity
     */
    constructor(mass: CoreGraphics.CGFloat, stiffness: CoreGraphics.CGFloat, damping: CoreGraphics.CGFloat, initialVelocity: CoreFoundation.CGVector);
    /**
     * Creates a timing parameters object from data in an unarchiver.
     * @paramLabel dampingRatio
     */
    constructor(dampingRatio: CoreGraphics.CGFloat);
}