import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * Manages the layout process inside the viewport interacting with its delegate.
 */
export class NSTextViewportLayoutController extends ObjectiveC.NSObject{
    /**
     * Creates a new instance with the text layout manager you provide.
     * @paramLabel textLayoutManager
     */
    constructor(textLayoutManager: UIKit.NSTextLayoutManager);
    /**
     * The delegate for the text layout manager object.
     */
    delegate: UIKit.NSTextViewportLayoutControllerDelegate
    /**
     * Returns the text layout manager for this viewport layout controller.
     */
    textLayoutManager: UIKit.NSTextLayoutManager
    /**
     * Returns the visible bounds of the view, plus the overdraw area.
     */
    viewportBounds: CoreFoundation.CGRect
    /**
     * Returns the text range of the current viewport layout.
     */
    viewportRange: UIKit.NSTextRange
    /**
     * Performs layout in the viewport.
     */
    layoutViewport(): void;
    /**
     * Relocates the viewport to the location you specify.
     * @paramLabel to
     */
    relocateViewport(to: UIKit.NSTextLocation): CoreGraphics.CGFloat;
    /**
     * Adjusts the viewport rect by the specified offset if needed.
     * @paramLabel byVerticalOffset
     */
    adjustViewport(byVerticalOffset: CoreGraphics.CGFloat): void;
}