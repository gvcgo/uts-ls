import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Renders previews of text dragged by the user.
 */
export class UITextDragPreviewRenderer extends ObjectiveC.NSObject{
    /**
     * Returns an initialized renderer of a text drag preview with the specified layout manager, range, and rectangle detection behavior.
     * @paramLabel layoutManager
     * @paramLabel range
     */
    constructor(layoutManager: UIKit.NSLayoutManager, range: Foundation._NSRange);
    /**
     * Returns an initialized renderer of a text drag preview with the specified layout manager, range, and rectangle detection behavior.
     * @paramLabel layoutManager
     * @paramLabel range
     * @paramLabel unifyRects
     */
    constructor(layoutManager: UIKit.NSLayoutManager, range: Foundation._NSRange, unifyRects: Swift.Bool);
    /**
     * The layout manager that renders the text drag preview.
     */
    layoutManager: UIKit.NSLayoutManager
    /**
     * The image of the text drag preview that’s rendered by the layout manager.
     */
    image: UIKit.UIImage
    /**
     * The bounding rectangle of the first line of text in the drag preview.
     */
    firstLineRect: CoreFoundation.CGRect
    /**
     * The bounding rectangle of the text in the middle of the drag preview.
     */
    bodyRect: CoreFoundation.CGRect
    /**
     * The bounding rectangle of the last line of text in the drag preview.
     */
    lastLineRect: CoreFoundation.CGRect
    /**
     * Adjusts the size and origin of the bounding rectangles during a text drag operation.
     * @paramLabel firstLineRect
     * @paramLabel bodyRect
     * @paramLabel lastLineRect
     * @paramLabel textOrigin
     */
    adjust(firstLineRect: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, bodyRect: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, lastLineRect: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, textOrigin: CoreFoundation.CGPoint): void;
}