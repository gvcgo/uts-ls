import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * Optional methods that delegates implement to reposond to viewport layout changes.
 */
export interface NSTextViewportLayoutControllerDelegate<NSTextViewportLayoutControllerDelegate> extends NSObjectProtocol{
    /**
     * Returns the current viewport, which is the view visible bounds plus the overdraw area.
     * @paramLabel for
     */
    viewportBounds<NSTextViewportLayoutControllerDelegate>(_for: UIKit.NSTextViewportLayoutController): CoreFoundation.CGRect;
    /**
     * The method the framework calls when the layout controller lays out a text layout fragment in the UI.
     * @paramLabel _
     * @paramLabel configureRenderingSurfaceFor
     */
    textViewportLayoutController<NSTextViewportLayoutControllerDelegate>(param1: UIKit.NSTextViewportLayoutController, configureRenderingSurfaceFor: UIKit.NSTextLayoutFragment): void;
    /**
     * The method the framework calls before the text viewport layout controller starts its layout process.
     * @paramLabel _
     */
    textViewportLayoutControllerWillLayout<NSTextViewportLayoutControllerDelegate>(param1: UIKit.NSTextViewportLayoutController): void;
    /**
     * The method the framework calls when the text viewport layout controller finishes its layout process.
     * @paramLabel _
     */
    textViewportLayoutControllerDidLayout<NSTextViewportLayoutControllerDelegate>(param1: UIKit.NSTextViewportLayoutController): void;
}