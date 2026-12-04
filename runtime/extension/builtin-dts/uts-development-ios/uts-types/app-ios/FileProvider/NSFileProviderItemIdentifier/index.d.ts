import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * A unique identifier for an item managed by the File Provider extension.
 */
export class NSFileProviderItemIdentifier{
    /**
     * Returns a newly instantiated persistent identifier.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Returns a newly instantiated persistent identifier.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The persistent identifier for the root directory of the file provider's shared file hierarchy.
     */
    static rootContainer: FileProvider.NSFileProviderItemIdentifier
    /**
     * The persistent identifier representing the working set of documents and directories.
     */
    static workingSet: FileProvider.NSFileProviderItemIdentifier
    /**
     * The persistent identifier for the parent of all trashed items.
     */
    static trashContainer: FileProvider.NSFileProviderItemIdentifier
}