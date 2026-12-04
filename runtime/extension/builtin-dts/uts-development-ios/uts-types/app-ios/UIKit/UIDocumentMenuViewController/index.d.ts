import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A list of all the available document providers for a given file type and mode, in addition to custom menu items that you add.
 */
export class UIDocumentMenuViewController extends UIKit.UIViewController{
    /**
     * Creates a document menu from data in an unarchiver.
     * @paramLabel documentTypes
     * @paramLabel in
     */
    constructor(documentTypes: Swift.String[], _in: UIKit.UIDocumentPickerMode);
    /**
     * Creates a document menu from data in an unarchiver.
     * @paramLabel url
     * @paramLabel in
     */
    constructor(url: Foundation.URL, _in: UIKit.UIDocumentPickerMode);
    /**
     * Creates a document menu from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Adds a custom menu item to the list of document pickers.
     * @paramLabel withTitle
     * @paramLabel image
     * @paramLabel order
     * @paramLabel handler
     */
    addOption(withTitle: Swift.String, image: UIKit.UIImage, order: UIKit.UIDocumentMenuOrder, handler: (param0: void)=> void): void;
    /**
     * The document menu’s delegate.
     */
    delegate: UIKit.UIDocumentMenuDelegate
    /**
     * Creates a document menu from data in an unarchiver.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a document menu from data in an unarchiver.
     */
    constructor();
}