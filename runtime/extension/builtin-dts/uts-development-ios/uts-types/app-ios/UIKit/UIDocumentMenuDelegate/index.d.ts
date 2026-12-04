import * as UIKit from 'UIKit';

/**
 * A set of methods that you must implement to track user interactions with a document menu view controller. 
 */
export interface UIDocumentMenuDelegate<UIDocumentMenuDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user has selected a document picker from the menu.
     * @paramLabel _
     * @paramLabel didPickDocumentPicker
     */
    documentMenu<UIDocumentMenuDelegate>(param1: UIKit.UIDocumentMenuViewController, didPickDocumentPicker: UIKit.UIDocumentPickerViewController): void;
    /**
     * Tells the delegate that the user dismissed the document menu.
     * @paramLabel _
     */
    documentMenuWasCancelled<UIDocumentMenuDelegate>(param1: UIKit.UIDocumentMenuViewController): void;
}