import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A view controller that previews, opens, or prints files with a file format that your app can’t handle directly.
 */
export class UIDocumentInteractionController extends ObjectiveC.NSObject{
    /**
     * Creates a document interaction controller with the specified URL.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * The delegate you want to receive document interaction notifications.
     */
    delegate: UIKit.UIDocumentInteractionControllerDelegate
    /**
     * The URL identifying the target file on the local filesystem.
     */
    url: Foundation.URL
    /**
     * The type of the target file.
     */
    uti: Swift.String
    /**
     * The name of the target file.
     */
    name: Swift.String
    /**
     * The images associated with the target file.
     */
    icons: UIKit.UIImage[]
    /**
     * Custom property list information for the target file.
     */
    annotation: any
    /**
     * Displays an options menu and anchors it to the specified bar button item.
     * @paramLabel from
     * @paramLabel in
     * @paramLabel animated
     */
    presentOptionsMenu(from: CoreFoundation.CGRect, _in: UIKit.UIView, animated: Swift.Bool): Swift.Bool;
    /**
     * Displays an options menu and anchors it to the specified bar button item.
     * @paramLabel from
     * @paramLabel animated
     */
    presentOptionsMenu(from: UIKit.UIBarButtonItem, animated: Swift.Bool): Swift.Bool;
    /**
     * Displays a full-screen preview of the target document.
     * @paramLabel animated
     */
    presentPreview(animated: Swift.Bool): Swift.Bool;
    /**
     * Displays a menu for opening the document and anchors that menu to the specified bar button item.
     * @paramLabel from
     * @paramLabel in
     * @paramLabel animated
     */
    presentOpenInMenu(from: CoreFoundation.CGRect, _in: UIKit.UIView, animated: Swift.Bool): Swift.Bool;
    /**
     * Displays a menu for opening the document and anchors that menu to the specified bar button item.
     * @paramLabel from
     * @paramLabel animated
     */
    presentOpenInMenu(from: UIKit.UIBarButtonItem, animated: Swift.Bool): Swift.Bool;
    /**
     * Dismisses the currently active document preview.
     * @paramLabel animated
     */
    dismissPreview(animated: Swift.Bool): void;
    /**
     * Dismisses the currently active menu. 
     * @paramLabel animated
     */
    dismissMenu(animated: Swift.Bool): void;
    /**
     * The system-supplied gesture recognizers for presenting a document interaction controller.
     */
    gestureRecognizers: UIKit.UIGestureRecognizer[]
    /**
     * Creates a document interaction controller with the specified URL.
     */
    constructor();
}