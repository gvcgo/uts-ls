import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as FileProvider from 'FileProvider';
import * as Swift from 'Swift';
import * as FileProviderUI from 'FileProviderUI';

/**
 * The custom user interface used to perform a selected action.
 */
export class FPUIActionExtensionViewController extends UIKit.UIViewController{
    /**
     * The extension context provided by the host app.
     */
    extensionContext: FileProviderUI.FPUIActionExtensionContext
    /**
     * Performs any necessary setup or configuration when an authentication error occurs.
     * @paramLabel forError
     */
    prepare(forError: Error): void;
    /**
     * Performs any necessary setup or configuration when an authentication error occurs.
     * @paramLabel forAction
     * @paramLabel itemIdentifiers
     */
    prepare(forAction: Swift.String, itemIdentifiers: FileProvider.NSFileProviderItemIdentifier[]): void;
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