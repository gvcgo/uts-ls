import * as QuickLook from 'QuickLook';
import * as Swift from 'Swift';

/**
 * The data source for a preview controller must adopt this protocol to provide preview items to the controller.
 */
export interface QLPreviewControllerDataSource<QLPreviewControllerDataSource>{
    /**
     * Returns the number of preview items to include in the preview navigation list.
     * @paramLabel in
     */
    numberOfPreviewItems<QLPreviewControllerDataSource>(_in: QuickLook.QLPreviewController): Swift.Int;
    /**
     * Returns the preview item that the controller should display for the specified index.
     * @paramLabel _
     * @paramLabel previewItemAt
     */
    previewController<QLPreviewControllerDataSource>(param1: QuickLook.QLPreviewController, previewItemAt: Swift.Int): QuickLook.QLPreviewItem;
}