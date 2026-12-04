export * from "./TestingModes"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as FileProvider from 'FileProvider';

/**
 * A File Provider extension's domain.
 */
export class NSFileProviderDomain extends ObjectiveC.NSObject{
    /**
     * Creates a new file provider domain with the specified identifier and display name.
     * @paramLabel identifier
     * @paramLabel displayName
     * @paramLabel pathRelativeToDocumentStorage
     */
    constructor(identifier: FileProvider.NSFileProviderDomainIdentifier, displayName: Swift.String, pathRelativeToDocumentStorage: Swift.String);
    /**
     * Creates a new file provider domain with the specified identifier and display name.
     * @paramLabel identifier
     * @paramLabel displayName
     */
    constructor(identifier: FileProvider.NSFileProviderDomainIdentifier, displayName: Swift.String);
    /**
     * The domain's unique identifier.
     */
    identifier: FileProvider.NSFileProviderDomainIdentifier
    /**
     * The name of the domain displayed in the user interface.
     */
    displayName: Swift.String
    /**
     * The path of the domain's subdirectory relative to the file provider's shared container.
     */
    pathRelativeToDocumentStorage: Swift.String
    /**
     * A Boolean value that indicates whether the user has enabled or disabled the domain.
     */
    userEnabled: Swift.Bool
    isReplicated: Swift.Bool
    /**
     * A mode that gives the File Provider extension more control over the system’s behavior during testing.
     */
    testingModes: FileProvider.NSFileProviderDomain.TestingModes
    /**
     * A unique identifier for the backing store used by the system.
     */
    backingStoreIdentity: Foundation.Data
    /**
     * Creates a new file provider domain with the specified identifier and display name.
     */
    constructor();
}