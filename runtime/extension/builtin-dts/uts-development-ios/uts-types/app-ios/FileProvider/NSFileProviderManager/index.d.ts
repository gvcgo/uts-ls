export * from "./DomainRemovalMode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as FileProvider from 'FileProvider';

/**
 * A manager object that you use to communicate with the file provider from either your app or your File Provider extension.
 */
export class NSFileProviderManager extends ObjectiveC.NSObject{
    /**
     * A property that returns the shared file provider manager object.
     */
    static default: FileProvider.NSFileProviderManager
    /**
     * Returns a newly created file provider manager for the specified domain.
     * @paramLabel for
     */
    constructor(_for: FileProvider.NSFileProviderDomain);
    /**
     * Alerts the system to changes in the specified folder’s content.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    signalEnumerator(_for: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: (Error))=> void): void;
    /**
     * Alerts the system to changes in the specified folder’s content.
     * @paramLabel for
     */
    signalEnumerator(_for: FileProvider.NSFileProviderItemIdentifier): void;
    /**
     * Returns the user-visible URL for an item.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    getUserVisibleURL(_for: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [Foundation.URL, Error])=> void): void;
    /**
     * Returns the user-visible URL for an item.
     * @paramLabel for
     */
    getUserVisibleURL(_for: FileProvider.NSFileProviderItemIdentifier): Foundation.URL;
    /**
     * Returns the identifier and domain for a user-visible URL.
     * @paramLabel at
     * @paramLabel completionHandler
     */
    static getIdentifierForUserVisibleFile(at: Foundation.URL, completionHandler: (param0: [FileProvider.NSFileProviderItemIdentifier, FileProvider.NSFileProviderDomainIdentifier, Error])=> void): void;
    /**
     * @paramLabel at
     */
    static identifierForUserVisibleFile(at: Foundation.URL): [FileProvider.NSFileProviderItemIdentifier, FileProvider.NSFileProviderDomainIdentifier];
    /**
     * Registers the URL session task responsible for the specified item.
     * @paramLabel _
     * @paramLabel forItemWithIdentifier
     * @paramLabel completionHandler
     */
    register(param1: Foundation.URLSessionTask, forItemWithIdentifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: (Error))=> void): void;
    /**
     * Registers the URL session task responsible for the specified item.
     * @paramLabel _
     * @paramLabel forItemWithIdentifier
     */
    register(param1: Foundation.URLSessionTask, forItemWithIdentifier: FileProvider.NSFileProviderItemIdentifier): void;
    /**
     * A purpose identifier for coordinated reads and writes.
     */
    providerIdentifier: Swift.String
    /**
     * The root URL for all shared documents.
     */
    documentStorageURL: Foundation.URL
    /**
     * Returns the URL of a directory that the File Provider extension can use to temporarily store files before passing them to the system.
     */
    temporaryDirectoryURL(): Foundation.URL;
    /**
     * Writes a document placeholder with the provided metadata.
     * @paramLabel at
     * @paramLabel withMetadata
     */
    static writePlaceholder(at: Foundation.URL, withMetadata: FileProvider.NSFileProviderItemProtocol): void;
    /**
     * Returns a placeholder URL for a given document URL.
     * @paramLabel for
     */
    static placeholderURL(_for: Foundation.URL): Foundation.URL;
    /**
     * Adds a domain to the File Provider extension.  
     * @paramLabel _
     * @paramLabel completionHandler
     */
    static add(param1: FileProvider.NSFileProviderDomain, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds a domain to the File Provider extension.  
     * @paramLabel _
     */
    static add(param1: FileProvider.NSFileProviderDomain): void;
    /**
     * Removes a domain from the File Provider extension using the specified options.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    static remove(param1: FileProvider.NSFileProviderDomain, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes a domain from the File Provider extension using the specified options.
     * @paramLabel _
     */
    static remove(param1: FileProvider.NSFileProviderDomain): void;
    /**
     * Removes a domain from the File Provider extension using the specified options.
     * @paramLabel _
     * @paramLabel mode
     * @paramLabel completionHandler
     */
    static remove(param1: FileProvider.NSFileProviderDomain, mode: FileProvider.NSFileProviderManager.DomainRemovalMode, completionHandler: (param0: [Foundation.URL, Error])=> void): void;
    /**
     * Removes a domain from the File Provider extension using the specified options.
     * @paramLabel _
     * @paramLabel mode
     */
    static remove(param1: FileProvider.NSFileProviderDomain, mode: FileProvider.NSFileProviderManager.DomainRemovalMode): Foundation.URL;
    /**
     * Returns all of the File Provider extension's domains.
     * @paramLabel _
     */
    static getDomainsWithCompletionHandler(param1: (param0: [FileProvider.NSFileProviderDomain[], Error])=> void): void;
    static domains(): FileProvider.NSFileProviderDomain[];
    /**
     * Removes all domains from the File Provider extension. 
     * @paramLabel completionHandler
     */
    static removeAllDomains(completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes all domains from the File Provider extension. 
     */
    static removeAllDomains(): void;
    /**
     * Indicates a resolved error.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    signalErrorResolved(param1: Error, completionHandler: (param0: (Error))=> void): void;
    /**
     * Indicates a resolved error.
     * @paramLabel _
     */
    signalErrorResolved(param1: Error): void;
    /**
     * Returns a progress object that tracks either the uploading or downloading of items from the File Provider extension’s remote storage.
     * @paramLabel for
     */
    globalProgress(_for: Foundation.Progress.FileOperationKind): Foundation.Progress;
    /**
     * Returns an enumerator for all the items the system currently stores on disk.
     */
    enumeratorForMaterializedItems(): FileProvider.NSFileProviderEnumerator;
    /**
     * Returns an enumerator for the set of pending items.
     */
    enumeratorForPendingItems(): FileProvider.NSFileProviderPendingSetEnumerator;
    /**
     * @paramLabel _
     * @paramLabel fromDirectoryAt
     * @paramLabel completionHandler
     */
    static import(param1: FileProvider.NSFileProviderDomain, fromDirectoryAt: Foundation.URL, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel _
     * @paramLabel fromDirectoryAt
     */
    static import(param1: FileProvider.NSFileProviderDomain, fromDirectoryAt: Foundation.URL): void;
    /**
     * Tells the system to reimport the item and its content recursively.
     * @paramLabel below
     * @paramLabel completionHandler
     */
    reimportItems(below: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: (Error))=> void): void;
    /**
     * Tells the system to reimport the item and its content recursively.
     * @paramLabel below
     */
    reimportItems(below: FileProvider.NSFileProviderItemIdentifier): void;
    /**
     * @paramLabel of
     * @paramLabel forItemWithIdentifier
     * @paramLabel options
     * @paramLabel completionHandler
     */
    requestModification(of: FileProvider.NSFileProviderItemFields, forItemWithIdentifier: FileProvider.NSFileProviderItemIdentifier, options: FileProvider.NSFileProviderModifyItemOptions, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel of
     * @paramLabel forItemWithIdentifier
     * @paramLabel options
     */
    requestModification(of: FileProvider.NSFileProviderItemFields, forItemWithIdentifier: FileProvider.NSFileProviderItemIdentifier, options: FileProvider.NSFileProviderModifyItemOptions): void;
    /**
     * Asks the system to remove an item from its cache.
     * @paramLabel identifier
     * @paramLabel completionHandler
     */
    evictItem(identifier: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: (Error))=> void): void;
    /**
     * Asks the system to remove an item from its cache.
     * @paramLabel identifier
     */
    evictItem(identifier: FileProvider.NSFileProviderItemIdentifier): void;
    /**
     * Requests a notification after the system completes all the specified changes.
     * @paramLabel below
     * @paramLabel completionHandler
     */
    waitForChanges(below: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: (Error))=> void): void;
    /**
     * Requests a notification after the system completes all the specified changes.
     * @paramLabel below
     */
    waitForChanges(below: FileProvider.NSFileProviderItemIdentifier): void;
    /**
     * Requests a notification after the domain stabilizes.
     * @paramLabel completionHandler
     */
    waitForStabilization(completionHandler: (param0: (Error))=> void): void;
    /**
     * Requests a notification after the domain stabilizes.
     */
    waitForStabilization(): void;
    /**
     * @paramLabel named
     * @paramLabel for
     * @paramLabel completionHandler
     */
    getService(named: Foundation.NSFileProviderServiceName, _for: FileProvider.NSFileProviderItemIdentifier, completionHandler: (param0: [Foundation.NSFileProviderService, Error])=> void): void;
    /**
     * @paramLabel named
     * @paramLabel for
     */
    service(named: Foundation.NSFileProviderServiceName, _for: FileProvider.NSFileProviderItemIdentifier): Foundation.NSFileProviderService;
    /**
     * Lists all the operations that are ready for scheduling.
     */
    listAvailableTestingOperations(): FileProvider.NSFileProviderTestingOperation[];
    /**
     * Asks the system to schedule and execute the specified operations.
     * @paramLabel _
     */
    run(param1: FileProvider.NSFileProviderTestingOperation[]): ;
}