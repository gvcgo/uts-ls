export * from "./WritingOptions"
export * from "./ReadingOptions"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that coordinates the reading and writing of files and directories among file presenters.
 */
export class NSFileCoordinator extends ObjectiveC.NSObject{
    /**
     * Registers the specified file presenter object so that it can receive notifications.
     * @paramLabel _
     */
    static addFilePresenter(param1: Foundation.NSFilePresenter): void;
    /**
     * Unregisters the specified file presenter object.
     * @paramLabel _
     */
    static removeFilePresenter(param1: Foundation.NSFilePresenter): void;
    /**
     * Returns an array containing the currently registered file presenter objects. 
     */
    static filePresenters: Foundation.NSFilePresenter[]
    /**
     * Initializes and returns a file coordinator object using the specified file presenter.
     * @paramLabel filePresenter
     */
    constructor(filePresenter: Foundation.NSFilePresenter);
    /**
     * A string that uniquely identifies the file access that was performed by this file coordinator.
     */
    purposeIdentifier: Swift.String
    /**
     * Initiates a write operation that involves a secondary write operation.  
     * @paramLabel with
     * @paramLabel queue
     * @paramLabel byAccessor
     */
    coordinate(_with: Foundation.NSFileAccessIntent[], queue: Foundation.OperationQueue, byAccessor: (param0: (Error))=> void): void;
    /**
     * Initiates a write operation that involves a secondary write operation.  
     * @paramLabel readingItemAt
     * @paramLabel options
     * @paramLabel error
     * @paramLabel byAccessor
     */
    coordinate(readingItemAt: Foundation.URL, options: Foundation.NSFileCoordinator.ReadingOptions, error: Swift.AutoreleasingUnsafeMutablePointer, byAccessor: (param0: (Foundation.URL))=> void): void;
    /**
     * Initiates a write operation that involves a secondary write operation.  
     * @paramLabel writingItemAt
     * @paramLabel options
     * @paramLabel error
     * @paramLabel byAccessor
     */
    coordinate(writingItemAt: Foundation.URL, options: Foundation.NSFileCoordinator.WritingOptions, error: Swift.AutoreleasingUnsafeMutablePointer, byAccessor: (param0: (Foundation.URL))=> void): void;
    /**
     * Initiates a write operation that involves a secondary write operation.  
     * @paramLabel readingItemAt
     * @paramLabel options
     * @paramLabel writingItemAt
     * @paramLabel options
     * @paramLabel error
     * @paramLabel byAccessor
     */
    coordinate(readingItemAt: Foundation.URL, options: Foundation.NSFileCoordinator.ReadingOptions, writingItemAt: Foundation.URL, options: Foundation.NSFileCoordinator.WritingOptions, error: Swift.AutoreleasingUnsafeMutablePointer, byAccessor: (param0: [Foundation.URL, Foundation.URL])=> void): void;
    /**
     * Initiates a write operation that involves a secondary write operation.  
     * @paramLabel writingItemAt
     * @paramLabel options
     * @paramLabel writingItemAt
     * @paramLabel options
     * @paramLabel error
     * @paramLabel byAccessor
     */
    coordinate(writingItemAt: Foundation.URL, options: Foundation.NSFileCoordinator.WritingOptions, writingItemAt: Foundation.URL, options: Foundation.NSFileCoordinator.WritingOptions, error: Swift.AutoreleasingUnsafeMutablePointer, byAccessor: (param0: [Foundation.URL, Foundation.URL])=> void): void;
    /**
     * Prepare to read or write from multiple files in a single batch operation.
     * @paramLabel forReadingItemsAt
     * @paramLabel options
     * @paramLabel writingItemsAt
     * @paramLabel options
     * @paramLabel error
     * @paramLabel byAccessor
     */
    prepare(forReadingItemsAt: Foundation.URL[], options: Foundation.NSFileCoordinator.ReadingOptions, writingItemsAt: Foundation.URL[], options: Foundation.NSFileCoordinator.WritingOptions, error: Swift.AutoreleasingUnsafeMutablePointer, byAccessor: (param0: (param0: void)=> void)=> void): void;
    /**
     * Tells observing file providers that the item's ubiquity attributes have changed.
     * @paramLabel at
     * @paramLabel willMoveTo
     */
    item(at: Foundation.URL, willMoveTo: Foundation.URL): void;
    /**
     * Tells observing file providers that the item's ubiquity attributes have changed.
     * @paramLabel at
     * @paramLabel didMoveTo
     */
    item(at: Foundation.URL, didMoveTo: Foundation.URL): void;
    /**
     * Tells observing file providers that the item's ubiquity attributes have changed.
     * @paramLabel at
     * @paramLabel didChangeUbiquityAttributes
     */
    item(at: Foundation.URL, didChangeUbiquityAttributes: Swift.Set<Foundation.URLResourceKey>): void;
    /**
     * Cancels any active file coordination calls.
     */
    cancel(): void;
    /**
     * Initializes and returns a file coordinator object using the specified file presenter.
     */
    constructor();
}