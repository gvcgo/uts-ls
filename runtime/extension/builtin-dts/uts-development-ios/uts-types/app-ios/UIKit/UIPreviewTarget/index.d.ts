import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that specifies the container view to use for animations.
 */
export class UIPreviewTarget extends ObjectiveC.NSObject{
    /**
     * Creates a preview target object using the specified container view and center point.
     * @paramLabel container
     * @paramLabel center
     * @paramLabel transform
     */
    constructor(container: UIKit.UIView, center: CoreFoundation.CGPoint, transform: CoreFoundation.CGAffineTransform);
    /**
     * Creates a preview target object using the specified container view and center point.
     * @paramLabel container
     * @paramLabel center
     */
    constructor(container: UIKit.UIView, center: CoreFoundation.CGPoint);
    /**
     * The container for the view being animated.  
     */
    container: UIKit.UIView
    /**
     * The point in the containing view at which to place the center of the view being animated.
     */
    center: CoreFoundation.CGPoint
    /**
     * An affine transform to apply to the view being animated.
     */
    transform: CoreFoundation.CGAffineTransform
}