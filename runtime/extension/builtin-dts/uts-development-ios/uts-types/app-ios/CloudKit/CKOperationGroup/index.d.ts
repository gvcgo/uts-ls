export * from "./TransferSize"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * An explicit association between two or more operations.
 */
export class CKOperationGroup extends ObjectiveC.NSObject{
    /**
     * Creates an operation group from a serialized instance.
     */
    constructor();
    /**
     * Creates an operation group from a serialized instance.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The operation group’s unique identifier.
     */
    operationGroupID: Swift.String
    /**
     * The default configuration for operations in the group.
     */
    defaultConfiguration: CloudKit.CKOperation.Configuration
    /**
     * The operation group’s name.
     */
    name: Swift.String
    /**
     * The number of operations in the operation group.
     */
    quantity: Swift.Int
    /**
     * The estimated size of traffic to upload to CloudKit.
     */
    expectedSendSize: CloudKit.CKOperationGroup.TransferSize
    /**
     * The estimated size of traffic to download from CloudKit.
     */
    expectedReceiveSize: CloudKit.CKOperationGroup.TransferSize
}