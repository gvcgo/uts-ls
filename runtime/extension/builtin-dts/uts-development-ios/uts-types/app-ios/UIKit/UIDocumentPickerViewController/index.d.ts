import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller that provides access to documents or destinations outside your app’s sandbox.
 */
export class UIDocumentPickerViewController extends UIKit.UIViewController{
    /**
     * Creates and returns a document picker that can export or move the specified documents.
     * @paramLabel documentTypes
     * @paramLabel in
     */
    constructor(documentTypes: Swift.String[], _in: UIKit.UIDocumentPickerMode);
    /**
     * Creates and returns a document picker that can export or move the specified documents.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates and returns a document picker that can export or move the specified documents.
     * @paramLabel url
     * @paramLabel in
     */
    constructor(url: Foundation.URL, _in: UIKit.UIDocumentPickerMode);
    /**
     * Creates and returns a document picker that can export or move the specified documents.
     * @paramLabel urls
     * @paramLabel in
     */
    constructor(urls: Foundation.URL[], _in: UIKit.UIDocumentPickerMode);
    /**
     * Creates and returns a document picker that can export or move the specified documents.
     * @paramLabel forExporting
     * @paramLabel asCopy
     */
    constructor(forExporting: Foundation.URL[], asCopy: Swift.Bool);
    /**
     * Creates and returns a document picker that can export or move the specified documents.
     * @paramLabel forExporting
     */
    constructor(forExporting: Foundation.URL[]);
    /**
     * An object that acts as the delegate of the view controller.
     */
    delegate: UIKit.UIDocumentPickerDelegate
    /**
     * The type of file transfer operation that the document picker uses.
     */
    documentPickerMode: UIKit.UIDocumentPickerMode
    /**
     * A Boolean value that determines whether the user can select more than one document at a time.
     */
    allowsMultipleSelection: Swift.Bool
    /**
     * A Boolean value that determines whether the browser always shows file extensions.
     */
    shouldShowFileExtensions: Swift.Bool
    /**
     * The initial directory that the document picker displays.
     */
    directoryURL: Foundation.URL
    /**
     * Creates and returns a document picker that can export or move the specified documents.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates and returns a document picker that can export or move the specified documents.
     */
    constructor();
}