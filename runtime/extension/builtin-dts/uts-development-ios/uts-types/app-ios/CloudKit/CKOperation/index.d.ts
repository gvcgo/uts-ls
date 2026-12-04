export * from "./Configuration"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CloudKit from 'CloudKit';

/**
 * The abstract base class for all operations that execute in a database.
 */
export class CKOperation extends Foundation.Operation{
    /**
     * Creates an operation.
     */
    constructor();
    /**
     * The operation’s configuration.
     */
    configuration: CloudKit.CKOperation.Configuration
    /**
     * The operation’s group.
     */
    group: CloudKit.CKOperationGroup
    /**
     * The closure to execute when the server begins to store callbacks for the long-lived operation.
     */
    longLivedOperationWasPersistedBlock: (param0: void)=> void
    /**
     * The operation’s container.
     */
    container: CloudKit.CKContainer
    /**
     * A Boolean value that indicates whether the operation can send data over the cellular network.
     */
    allowsCellularAccess: Swift.Bool
    /**
     * A Boolean value that indicates whether the operation is long-lived.
     */
    isLongLived: Swift.Bool
    /**
     * The timeout interval when waiting for additional data.
     */
    timeoutIntervalForRequest: Swift.Double
    /**
     * The maximum amount of time that a resource request can use.
     */
    timeoutIntervalForResource: Swift.Double
    /**
     * A unique identifier for a long-lived operation.
     */
    operationID: Swift.String
}