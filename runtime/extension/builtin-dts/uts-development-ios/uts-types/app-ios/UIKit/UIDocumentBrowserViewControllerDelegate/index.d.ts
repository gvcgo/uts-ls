import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The protocol you implement to respond as the user interacts with the document browser.
 */
export interface UIDocumentBrowserViewControllerDelegate<UIDocumentBrowserViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user has selected one or more documents.
     * @paramLabel _
     * @paramLabel didPickDocumentURLs
     */
    documentBrowser<UIDocumentBrowserViewControllerDelegate>(param1: UIKit.UIDocumentBrowserViewController, didPickDocumentURLs: Foundation.URL[]): void;
    /**
     * Tells the delegate that the user has selected one or more documents.
     * @paramLabel _
     * @paramLabel didPickDocumentsAt
     */
    documentBrowser<UIDocumentBrowserViewControllerDelegate>(param1: UIKit.UIDocumentBrowserViewController, didPickDocumentsAt: Foundation.URL[]): void;
    /**
     * Tells the delegate that the user has selected one or more documents.
     * @paramLabel _
     * @paramLabel didRequestDocumentCreationWithHandler
     */
    documentBrowser<UIDocumentBrowserViewControllerDelegate>(param1: UIKit.UIDocumentBrowserViewController, didRequestDocumentCreationWithHandler: (param0: [Foundation.URL, UIKit.UIDocumentBrowserViewController.ImportMode])=> void): void;
    /**
     * Tells the delegate that the user has selected one or more documents.
     * @paramLabel _
     * @paramLabel didImportDocumentAt
     * @paramLabel toDestinationURL
     */
    documentBrowser<UIDocumentBrowserViewControllerDelegate>(param1: UIKit.UIDocumentBrowserViewController, didImportDocumentAt: Foundation.URL, toDestinationURL: Foundation.URL): void;
    /**
     * Tells the delegate that the user has selected one or more documents.
     * @paramLabel _
     * @paramLabel failedToImportDocumentAt
     * @paramLabel error
     */
    documentBrowser<UIDocumentBrowserViewControllerDelegate>(param1: UIKit.UIDocumentBrowserViewController, failedToImportDocumentAt: Foundation.URL, error: Error): void;
    /**
     * Tells the delegate that the user has selected one or more documents.
     * @paramLabel _
     * @paramLabel applicationActivitiesForDocumentURLs
     */
    documentBrowser<UIDocumentBrowserViewControllerDelegate>(param1: UIKit.UIDocumentBrowserViewController, applicationActivitiesForDocumentURLs: Foundation.URL[]): UIKit.UIActivity[];
    /**
     * Tells the delegate that the user has selected one or more documents.
     * @paramLabel _
     * @paramLabel willPresent
     */
    documentBrowser<UIDocumentBrowserViewControllerDelegate>(param1: UIKit.UIDocumentBrowserViewController, willPresent: UIKit.UIActivityViewController): void;
}