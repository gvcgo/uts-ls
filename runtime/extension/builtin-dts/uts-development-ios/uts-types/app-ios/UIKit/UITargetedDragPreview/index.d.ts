import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A drag item preview used by the system during lift, drop, or cancellation animation.
 */
export class UITargetedDragPreview extends UIKit.UITargetedPreview{
    /**
     * Returns a new targeted drag item preview based on an existing one, but with a new geometric target.
     * @paramLabel with
     */
    retargetedPreview(_with: UIKit.UIDragPreviewTarget): UIKit.UITargetedDragPreview;
    /**
     * Initializes a new targeted drag item preview with a URL, a title, and a drag item preview.
     * @paramLabel view
     * @paramLabel parameters
     * @paramLabel target
     */
    constructor(view: UIKit.UIView, parameters: UIKit.UIPreviewParameters, target: UIKit.UIPreviewTarget);
    /**
     * Initializes a new targeted drag item preview with a URL, a title, and a drag item preview.
     * @paramLabel view
     * @paramLabel parameters
     */
    constructor(view: UIKit.UIView, parameters: UIKit.UIPreviewParameters);
    /**
     * Initializes a new targeted drag item preview with a URL, a title, and a drag item preview.
     * @paramLabel view
     */
    constructor(view: UIKit.UIView);
    /**
     * Initializes a new targeted drag item preview with a URL, a title, and a drag item preview.
     * @paramLabel for
     * @paramLabel target
     */
    constructor(_for: Foundation.URL, target: UIKit.UIDragPreviewTarget);
    /**
     * Initializes a new targeted drag item preview with a URL, a title, and a drag item preview.
     * @paramLabel for
     * @paramLabel title
     * @paramLabel target
     */
    constructor(_for: Foundation.URL, title: Swift.String, target: UIKit.UIDragPreviewTarget);
}