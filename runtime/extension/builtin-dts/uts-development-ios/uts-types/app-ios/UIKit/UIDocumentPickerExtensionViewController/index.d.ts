import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';

/**
 * The principal class for the Document Picker View Controller extension.
 */
export class UIDocumentPickerExtensionViewController extends UIKit.UIViewController{
    /**
     * Dismisses the document picker.
     * @paramLabel to
     */
    dismissGrantingAccess(to: Foundation.URL): void;
    /**
     * Performs any custom configuration of the document picker view controller.
     * @paramLabel in
     */
    prepareForPresentation(_in: UIKit.UIDocumentPickerMode): void;
    /**
     * The document picker’s file-transfer operation. (read-only)
     */
    documentPickerMode: UIKit.UIDocumentPickerMode
    /**
     * The URL of the file to be exported. (read-only)
     */
    originalURL: Foundation.URL
    /**
     * An array of valid uniform type identifiers.
     */
    validTypes: Swift.String[]
    /**
     * An identifier shared by this Document Picker extension and its corresponding File Provider extension. (read-only)
     */
    providerIdentifier: Swift.String
    /**
     * The root URL for documents provided by the corresponding File Provider extension. (read-only)
     */
    documentStorageURL: Foundation.URL
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}