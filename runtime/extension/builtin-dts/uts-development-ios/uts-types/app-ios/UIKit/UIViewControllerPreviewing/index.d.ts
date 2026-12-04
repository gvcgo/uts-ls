import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A set of methods that define the interface for configuring a previewing view controller on devices that support 3D Touch.
 */
export interface UIViewControllerPreviewing<UIViewControllerPreviewing> extends NSObjectProtocol{
    /**
     * A gesture recognizer suitable for setting up failure requirements for a preview’s (peek’s) gestures.
     */
    previewingGestureRecognizerForFailureRelationship: UIKit.UIGestureRecognizer
    /**
     * The previewing view controller's delegate for managing preview (peek) and commit (pop) view controllers.
     */
    delegate: UIKit.UIViewControllerPreviewingDelegate
    /**
     * A source view, in a previewing view controller’s view hierarchy, responds to a 3D Touch by the user.
     */
    sourceView: UIKit.UIView
    /**
     * The rectangle, in the source view’s coordinate system, that responds to a 3D Touch by a user and remains visually sharp while surrounding content blurs.
     */
    sourceRect: CoreFoundation.CGRect
}