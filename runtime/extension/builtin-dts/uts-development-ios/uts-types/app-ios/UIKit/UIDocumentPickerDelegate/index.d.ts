import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A set of methods for tracking when the user selects a document or destination, or cancels the operation.
 */
export interface UIDocumentPickerDelegate<UIDocumentPickerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user has selected a document or a destination.
     * @paramLabel _
     * @paramLabel didPickDocumentsAt
     */
    documentPicker<UIDocumentPickerDelegate>(param1: UIKit.UIDocumentPickerViewController, didPickDocumentsAt: Foundation.URL[]): void;
    /**
     * Tells the delegate that the user canceled the document picker.
     * @paramLabel _
     */
    documentPickerWasCancelled<UIDocumentPickerDelegate>(param1: UIKit.UIDocumentPickerViewController): void;
    /**
     * Tells the delegate that the user has selected a document or a destination.
     * @paramLabel _
     * @paramLabel didPickDocumentAt
     */
    documentPicker<UIDocumentPickerDelegate>(param1: UIKit.UIDocumentPickerViewController, didPickDocumentAt: Foundation.URL): void;
}