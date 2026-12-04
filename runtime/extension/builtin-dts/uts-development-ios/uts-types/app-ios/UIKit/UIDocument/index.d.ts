export * from "./State"
export * from "./SaveOperation"
export * from "./ChangeKind"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An abstract base class for managing discrete portions of your app’s data.
 */
export class UIDocument extends ObjectiveC.NSObject{
    /**
     * Returns a document object initialized with its file-system location.
     * @paramLabel fileURL
     */
    constructor(fileURL: Foundation.URL);
    /**
     * The file URL with which the document was initialized.
     */
    fileURL: Foundation.URL
    /**
     * The localized name of the document.
     */
    localizedName: Swift.String
    /**
     * The file type of the document.
     */
    fileType: Swift.String
    /**
     * The date and time the document file was last modified.
     */
    fileModificationDate: Foundation.Date
    /**
     * The current state of the document.
     */
    documentState: UIKit.UIDocument.State
    /**
     * The upload or download progress of a document.
     */
    progress: Foundation.Progress
    /**
     * Opens a document asynchronously.
     * @paramLabel completionHandler
     */
    open(completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Opens a document asynchronously.
     */
    open(): Swift.Bool;
    /**
     * Asynchronously closes the document after saving any changes.
     * @paramLabel completionHandler
     */
    close(completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Asynchronously closes the document after saving any changes.
     */
    close(): Swift.Bool;
    /**
     * Loads the document data into the app’s data model.
     * @paramLabel fromContents
     * @paramLabel ofType
     */
    load(fromContents: any, ofType: Swift.String): void;
    /**
     * Returns the document data to be saved.
     * @paramLabel forType
     */
    contents(forType: Swift.String): any;
    /**
     * Disables editing when it’s unsafe to make changes to a document.
     */
    disableEditing(): void;
    /**
     * Enables editing when it’s safe again to make changes to a document.
     */
    enableEditing(): void;
    /**
     * The undo manager for the document.
     */
    undoManager: Foundation.UndoManager
    /**
     * A Boolean value that indicates whether the document has any unsaved changes.
     */
    hasUnsavedChanges: Swift.Bool
    /**
     * Updates the change count with reference to a change-count token passed in by UIKit.
     * @paramLabel _
     */
    updateChangeCount(param1: UIKit.UIDocument.ChangeKind): void;
    /**
     * Returns a change token for a specific save operation.
     * @paramLabel for
     */
    changeCountToken(_for: UIKit.UIDocument.SaveOperation): any;
    /**
     * Updates the change count with reference to a change-count token passed in by UIKit.
     * @paramLabel withToken
     * @paramLabel for
     */
    updateChangeCount(withToken: any, _for: UIKit.UIDocument.SaveOperation): void;
    /**
     * Saves document data to the specified location in the application sandbox.
     * @paramLabel to
     * @paramLabel for
     * @paramLabel completionHandler
     */
    save(to: Foundation.URL, _for: UIKit.UIDocument.SaveOperation, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Saves document data to the specified location in the application sandbox.
     * @paramLabel to
     * @paramLabel for
     */
    save(to: Foundation.URL, _for: UIKit.UIDocument.SaveOperation): Swift.Bool;
    /**
     * Initiates automatic saving of documents with unsaved changes.
     * @paramLabel completionHandler
     */
    autosave(completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Initiates automatic saving of documents with unsaved changes.
     */
    autosave(): Swift.Bool;
    /**
     * Returns the file type to use for saving a document.
     */
    savingFileType: Swift.String
    /**
     * Returns a file extension to append to the file URL of the document file being written.
     * @paramLabel forType
     * @paramLabel saveOperation
     */
    fileNameExtension(forType: Swift.String, saveOperation: UIKit.UIDocument.SaveOperation): Swift.String;
    /**
     * Writes the document data to disk at the sandbox location indicated by a file URL.
     * @paramLabel _
     * @paramLabel andAttributes
     * @paramLabel safelyTo
     * @paramLabel for
     */
    writeContents(param1: any, andAttributes: , safelyTo: Foundation.URL, _for: UIKit.UIDocument.SaveOperation): void;
    /**
     * Writes the document data to disk at the sandbox location indicated by a file URL.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel for
     * @paramLabel originalContentsURL
     */
    writeContents(param1: any, to: Foundation.URL, _for: UIKit.UIDocument.SaveOperation, originalContentsURL: Foundation.URL): void;
    /**
     * Returns a dictionary of file attributes to associate with the document file when writing or updating it.
     * @paramLabel to
     * @paramLabel for
     */
    fileAttributesToWrite(to: Foundation.URL, _for: UIKit.UIDocument.SaveOperation): ;
    /**
     * Reads the document data in a file at a specified location in the application sandbox.
     * @paramLabel from
     */
    read(from: Foundation.URL): void;
    /**
     * Schedules a document-reading or document-writing operation on a concurrent background queue.
     * @paramLabel _
     */
    performAsynchronousFileAccess(param1: (param0: void)=> void): void;
    /**
     * Handles an error that occurs during an attempt to read, save, or revert a document.
     * @paramLabel _
     * @paramLabel userInteractionPermitted
     */
    handleError(param1: Error, userInteractionPermitted: Swift.Bool): void;
    /**
     * Tells UIKit that you have finished handled the error.
     * @paramLabel _
     * @paramLabel recovered
     */
    finishedHandlingError(param1: Error, recovered: Swift.Bool): void;
    /**
     * Indicates when it’s no longer safe to proceed without immediately handling the error.
     * @paramLabel forError
     */
    userInteractionNoLongerPermitted(forError: Error): void;
    /**
     * Reverts a document to the most recent document data stored on-disk.
     * @paramLabel toContentsOf
     * @paramLabel completionHandler
     */
    revert(toContentsOf: Foundation.URL, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Reverts a document to the most recent document data stored on-disk.
     * @paramLabel toContentsOf
     */
    revert(toContentsOf: Foundation.URL): Swift.Bool;
    /**
     * Returns a document object initialized with its file-system location.
     */
    constructor();
    static userActivityURLKey: Swift.String
    /**
     * A notification the document object posts when there’s a change in the state of the document.
     */
    static stateChangedNotification: Foundation.NSNotification.Name
    /**
     * An object encapsulating a user activity supported by this document.
     */
    userActivity: Foundation.NSUserActivity
    /**
     * Updates the state of the given user activity.
     * @paramLabel _
     */
    updateUserActivityState(param1: Foundation.NSUserActivity): void;
    /**
     * Restores the state needed to continue the given user activity.
     * @paramLabel _
     */
    restoreUserActivityState(param1: Foundation.NSUserActivity): void;
}