import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as QuickLook from 'QuickLook';

/**
 * The delegate of a preview controller must adopt this protocol.
 */
export interface QLPreviewControllerDelegate<QLPreviewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the preview is about to close.
     * @paramLabel _
     */
    previewControllerWillDismiss<QLPreviewControllerDelegate>(param1: QuickLook.QLPreviewController): void;
    /**
     * Tells the delegate that the preview was closed.
     * @paramLabel _
     */
    previewControllerDidDismiss<QLPreviewControllerDelegate>(param1: QuickLook.QLPreviewController): void;
    /**
     * Tells the delegate that the preview item’s edited content was successfully saved to a copy at the given URL.
     * @paramLabel _
     * @paramLabel shouldOpen
     * @paramLabel for
     */
    previewController<QLPreviewControllerDelegate>(param1: QuickLook.QLPreviewController, shouldOpen: Foundation.URL, _for: QuickLook.QLPreviewItem): Swift.Bool;
    /**
     * Tells the delegate that the preview item’s edited content was successfully saved to a copy at the given URL.
     * @paramLabel _
     * @paramLabel frameFor
     * @paramLabel inSourceView
     */
    previewController<QLPreviewControllerDelegate>(param1: QuickLook.QLPreviewController, frameFor: QuickLook.QLPreviewItem, inSourceView: Swift.AutoreleasingUnsafeMutablePointer): CoreFoundation.CGRect;
    /**
     * Tells the delegate that the preview item’s edited content was successfully saved to a copy at the given URL.
     * @paramLabel _
     * @paramLabel transitionImageFor
     * @paramLabel contentRect
     */
    previewController<QLPreviewControllerDelegate>(param1: QuickLook.QLPreviewController, transitionImageFor: QuickLook.QLPreviewItem, contentRect: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>): UIKit.UIImage;
    /**
     * Tells the delegate that the preview item’s edited content was successfully saved to a copy at the given URL.
     * @paramLabel _
     * @paramLabel transitionViewFor
     */
    previewController<QLPreviewControllerDelegate>(param1: QuickLook.QLPreviewController, transitionViewFor: QuickLook.QLPreviewItem): UIKit.UIView;
    /**
     * Tells the delegate that the preview item’s edited content was successfully saved to a copy at the given URL.
     * @paramLabel _
     * @paramLabel editingModeFor
     */
    previewController<QLPreviewControllerDelegate>(param1: QuickLook.QLPreviewController, editingModeFor: QuickLook.QLPreviewItem): QuickLook.QLPreviewItemEditingMode;
    /**
     * Tells the delegate that the preview item’s edited content was successfully saved to a copy at the given URL.
     * @paramLabel _
     * @paramLabel didUpdateContentsOf
     */
    previewController<QLPreviewControllerDelegate>(param1: QuickLook.QLPreviewController, didUpdateContentsOf: QuickLook.QLPreviewItem): void;
    /**
     * Tells the delegate that the preview item’s edited content was successfully saved to a copy at the given URL.
     * @paramLabel _
     * @paramLabel didSaveEditedCopyOf
     * @paramLabel at
     */
    previewController<QLPreviewControllerDelegate>(param1: QuickLook.QLPreviewController, didSaveEditedCopyOf: QuickLook.QLPreviewItem, at: Foundation.URL): void;
}