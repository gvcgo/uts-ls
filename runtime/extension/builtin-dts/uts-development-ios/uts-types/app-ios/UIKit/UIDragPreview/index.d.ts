import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A graphical preview for a single drag item, used by the system after a drag has started and when no related animation is running.
 */
export class UIDragPreview extends ObjectiveC.NSObject{
    /**
     * Initializes a drag item preview with a URL and title.
     * @paramLabel view
     * @paramLabel parameters
     */
    constructor(view: UIKit.UIView, parameters: UIKit.UIDragPreviewParameters);
    /**
     * Initializes a drag item preview with a URL and title.
     * @paramLabel view
     */
    constructor(view: UIKit.UIView);
    /**
     * The view associated with the drag item preview.
     */
    view: UIKit.UIView
    /**
     * The appearance parameters associated with the drag item preview.
     */
    parameters: UIKit.UIDragPreviewParameters
    /**
     * Initializes a drag item preview with a URL and title.
     * @paramLabel for
     */
    constructor(_for: Foundation.URL);
    /**
     * Initializes a drag item preview with a URL and title.
     * @paramLabel for
     * @paramLabel title
     */
    constructor(_for: Foundation.URL, title: Swift.String);
}