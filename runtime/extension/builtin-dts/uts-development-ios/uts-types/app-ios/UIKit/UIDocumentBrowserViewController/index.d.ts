export * from "./BrowserUserInterfaceStyle"
export * from "./ImportMode"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller for browsing and performing actions on documents that you store locally and in the cloud.
 */
export class UIDocumentBrowserViewController extends UIKit.UIViewController{
    /**
     * Initializes and returns a document browser view controller that can open the specified file types.
     * @paramLabel forOpeningFilesWithContentTypes
     */
    constructor(forOpeningFilesWithContentTypes: Swift.String[]);
    /**
     * The document browser’s delegate.
     */
    delegate: UIKit.UIDocumentBrowserViewControllerDelegate
    /**
     * A Boolean value that determines whether the document browser can create new documents.
     */
    allowsDocumentCreation: Swift.Bool
    /**
     * A Boolean value that determines whether the user can select and open more than one document at a time.
     */
    allowsPickingMultipleItems: Swift.Bool
    /**
     * The document types that the browser can open.
     */
    allowedContentTypes: Swift.String[]
    /**
     * Content types for browsing recent documents.
     */
    recentDocumentsContentTypes: Swift.String[]
    /**
     * A Boolean value that determines whether the browser always shows file extensions.
     */
    shouldShowFileExtensions: Swift.Bool
    /**
     * Additional bar button items that the document browser displays on the leading side of its navigation bar.
     */
    additionalLeadingNavigationBarButtonItems: UIKit.UIBarButtonItem[]
    /**
     * Additional bar button items that the document browser displays on the trailing side of its navigation bar.
     */
    additionalTrailingNavigationBarButtonItems: UIKit.UIBarButtonItem[]
    /**
     * Reveals, and optionally imports, the document at the provided URL.
     * @paramLabel at
     * @paramLabel importIfNeeded
     * @paramLabel completion
     */
    revealDocument(at: Foundation.URL, importIfNeeded: Swift.Bool, completion: (param0: [Foundation.URL, Error])=> void): void;
    /**
     * Reveals, and optionally imports, the document at the provided URL.
     * @paramLabel at
     * @paramLabel importIfNeeded
     */
    revealDocument(at: Foundation.URL, importIfNeeded: Swift.Bool): Foundation.URL;
    /**
     * Imports a document into the same location as an existing document.
     * @paramLabel at
     * @paramLabel nextToDocumentAt
     * @paramLabel mode
     * @paramLabel completionHandler
     */
    importDocument(at: Foundation.URL, nextToDocumentAt: Foundation.URL, mode: UIKit.UIDocumentBrowserViewController.ImportMode, completionHandler: (param0: [Foundation.URL, Error])=> void): void;
    /**
     * Imports a document into the same location as an existing document.
     * @paramLabel at
     * @paramLabel nextToDocumentAt
     * @paramLabel mode
     */
    importDocument(at: Foundation.URL, nextToDocumentAt: Foundation.URL, mode: UIKit.UIDocumentBrowserViewController.ImportMode): Foundation.URL;
    /**
     * Renames a document at the specified URL.
     * @paramLabel at
     * @paramLabel proposedName
     * @paramLabel completionHandler
     */
    renameDocument(at: Foundation.URL, proposedName: Swift.String, completionHandler: (param0: [Foundation.URL, Error])=> void): void;
    /**
     * Renames a document at the specified URL.
     * @paramLabel at
     * @paramLabel proposedName
     */
    renameDocument(at: Foundation.URL, proposedName: Swift.String): Foundation.URL;
    /**
     * Creates a transition controller that provides the standard system-loading and segue animations for the document browser.
     * @paramLabel forDocumentAt
     */
    transitionController(forDocumentAt: Foundation.URL): UIKit.UIDocumentBrowserTransitionController;
    /**
     * Creates a transition controller that provides the standard system-loading and segue animations for the document browser.
     * @paramLabel forDocumentURL
     */
    transitionController(forDocumentURL: Foundation.URL): UIKit.UIDocumentBrowserTransitionController;
    /**
     * Custom document browser actions.
     */
    customActions: UIKit.UIDocumentBrowserAction[]
    /**
     * The visual style for the document browser.
     */
    browserUserInterfaceStyle: UIKit.UIDocumentBrowserViewController.BrowserUserInterfaceStyle
    /**
     * The title for the Create Document button.
     */
    localizedCreateDocumentActionTitle: Swift.String
    /**
     * The aspect ratio for the Create Document button.
     */
    defaultDocumentAspectRatio: CoreGraphics.CGFloat
    /**
     * Initializes and returns a document browser view controller that can open the specified file types.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes and returns a document browser view controller that can open the specified file types.
     */
    constructor();
}