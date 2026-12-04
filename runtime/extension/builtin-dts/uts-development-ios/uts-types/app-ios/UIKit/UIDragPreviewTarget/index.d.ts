import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A geometric specification for the source or destination of a drag item preview, used by the system when a user drops items or cancels a drag activity.
 */
export class UIDragPreviewTarget extends UIKit.UIPreviewTarget{
    /**
     * @paramLabel container
     * @paramLabel center
     * @paramLabel transform
     */
    constructor(container: UIKit.UIView, center: CoreFoundation.CGPoint, transform: CoreFoundation.CGAffineTransform);
    /**
     * @paramLabel container
     * @paramLabel center
     */
    constructor(container: UIKit.UIView, center: CoreFoundation.CGPoint);
}