import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The interface a file coordinator uses to inform an object presenting a file about changes to that file made elsewhere in the system.
 */
export interface NSFilePresenter<NSFilePresenter> extends NSObjectProtocol{
    /**
     * The URL of the presented file or directory.
     */
    presentedItemURL: Foundation.URL
    /**
     * The operation queue in which to execute presenter-related messages. 
     */
    presentedItemOperationQueue: Foundation.OperationQueue
    /**
     * Notifies your object that another object or process wants to write to the presented file or directory.
     * @paramLabel toReader
     */
    relinquishPresentedItem<NSFilePresenter>(toReader: (param0: ((param0: void)=> void))=> void): void;
    /**
     * Notifies your object that another object or process wants to write to the presented file or directory.
     * @paramLabel toWriter
     */
    relinquishPresentedItem<NSFilePresenter>(toWriter: (param0: ((param0: void)=> void))=> void): void;
    /**
     * Tells your object to save any unsaved changes for the presented item.
     * @paramLabel completionHandler
     */
    savePresentedItemChanges<NSFilePresenter>(completionHandler: (param0: (Error))=> void): void;
    /**
     * Tells your object to save any unsaved changes for the presented item.
     */
    savePresentedItemChanges<NSFilePresenter>(): void;
    /**
     * Tells your object that its presented item is about to be deleted.
     * @paramLabel completionHandler
     */
    accommodatePresentedItemDeletion<NSFilePresenter>(completionHandler: (param0: (Error))=> void): void;
    /**
     * Tells your object that its presented item is about to be deleted.
     */
    accommodatePresentedItemDeletion<NSFilePresenter>(): void;
    /**
     * Tells your object that the presented item moved or was renamed.
     * @paramLabel to
     */
    presentedItemDidMove<NSFilePresenter>(to: Foundation.URL): void;
    /**
     * Tells your object that the presented item’s contents or attributes changed.
     */
    presentedItemDidChange<NSFilePresenter>(): void;
    /**
     * Tells your object that the file or file package's ubiquity attributes have changed.
     * @paramLabel _
     */
    presentedItemDidChangeUbiquityAttributes<NSFilePresenter>(param1: Swift.Set<Foundation.URLResourceKey>): void;
    /**
     * A list of ubiquity attributes used to generate and send notifications whenever an attribute in the list changes.
     */
    observedPresentedItemUbiquityAttributes: Swift.Set<Foundation.URLResourceKey>
    /**
     * Tells the delegate that a new version of the file or file package was added. 
     * @paramLabel _
     */
    presentedItemDidGain<NSFilePresenter>(param1: Foundation.NSFileVersion): void;
    /**
     * Tells the delegate that a version of the file or file package was removed.
     * @paramLabel _
     */
    presentedItemDidLose<NSFilePresenter>(param1: Foundation.NSFileVersion): void;
    /**
     * Tells the delegate that some other entity resolved a version conflict for the presenter’s file or file package. 
     * @paramLabel _
     */
    presentedItemDidResolveConflict<NSFilePresenter>(param1: Foundation.NSFileVersion): void;
    /**
     * Tells the delegate that some entity wants to delete an item that is inside of a presented directory. 
     * @paramLabel at
     * @paramLabel completionHandler
     */
    accommodatePresentedSubitemDeletion<NSFilePresenter>(at: Foundation.URL, completionHandler: (param0: (Error))=> void): void;
    /**
     * Tells the delegate that some entity wants to delete an item that is inside of a presented directory. 
     * @paramLabel at
     */
    accommodatePresentedSubitemDeletion<NSFilePresenter>(at: Foundation.URL): void;
    /**
     * Tells the delegate that an item was added to the presented directory.
     * @paramLabel at
     */
    presentedSubitemDidAppear<NSFilePresenter>(at: Foundation.URL): void;
    /**
     * Tells the delegate that an item in the presented directory moved to a new location.
     * @paramLabel at
     * @paramLabel didMoveTo
     */
    presentedSubitem<NSFilePresenter>(at: Foundation.URL, didMoveTo: Foundation.URL): void;
    /**
     * Tells the delegate that the contents or attributes of the specified item changed.
     * @paramLabel at
     */
    presentedSubitemDidChange<NSFilePresenter>(at: Foundation.URL): void;
    /**
     * Tells the delegate that an item in the presented directory moved to a new location.
     * @paramLabel at
     * @paramLabel didGain
     */
    presentedSubitem<NSFilePresenter>(at: Foundation.URL, didGain: Foundation.NSFileVersion): void;
    /**
     * Tells the delegate that an item in the presented directory moved to a new location.
     * @paramLabel at
     * @paramLabel didLose
     */
    presentedSubitem<NSFilePresenter>(at: Foundation.URL, didLose: Foundation.NSFileVersion): void;
    /**
     * Tells the delegate that an item in the presented directory moved to a new location.
     * @paramLabel at
     * @paramLabel didResolve
     */
    presentedSubitem<NSFilePresenter>(at: Foundation.URL, didResolve: Foundation.NSFileVersion): void;
}