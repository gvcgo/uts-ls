import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object describing the view to use during preview-related animations.
 */
export class UITargetedPreview extends ObjectiveC.NSObject{
    /**
     * Creates a targeted preview for a view in the current window.
     * @paramLabel view
     * @paramLabel parameters
     * @paramLabel target
     */
    constructor(view: UIKit.UIView, parameters: UIKit.UIPreviewParameters, target: UIKit.UIPreviewTarget);
    /**
     * Creates a targeted preview for a view in the current window.
     * @paramLabel view
     * @paramLabel parameters
     */
    constructor(view: UIKit.UIView, parameters: UIKit.UIPreviewParameters);
    /**
     * Creates a targeted preview for a view in the current window.
     * @paramLabel view
     */
    constructor(view: UIKit.UIView);
    /**
     * The container for the target view.
     */
    target: UIKit.UIPreviewTarget
    /**
     * The view that’s the target of the animation.
     */
    view: UIKit.UIView
    /**
     * Additional parameters to use when configuring the animations.
     */
    parameters: UIKit.UIPreviewParameters
    /**
     * The size of the view.
     */
    size: CoreFoundation.CGSize
    /**
     * Returns a targeted preview object with the same view and parameters, but with a different target container.
     * @paramLabel with
     */
    retargetedPreview(_with: UIKit.UIPreviewTarget): UIKit.UITargetedPreview;
}