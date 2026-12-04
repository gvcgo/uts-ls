import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterLockOperationErrorEvent extends ObjectiveC.NSObject{
    lockOperationType: Foundation.NSNumber
    operationSource: Foundation.NSNumber
    operationError: Foundation.NSNumber
    userIndex: Foundation.NSNumber
    fabricIndex: Foundation.NSNumber
    sourceNode: Foundation.NSNumber
    credentials: any[]
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}