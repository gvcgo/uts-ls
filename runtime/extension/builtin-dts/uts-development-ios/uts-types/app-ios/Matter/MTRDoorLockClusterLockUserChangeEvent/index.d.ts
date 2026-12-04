import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRDoorLockClusterLockUserChangeEvent extends ObjectiveC.NSObject{
    lockDataType: Foundation.NSNumber
    dataOperationType: Foundation.NSNumber
    operationSource: Foundation.NSNumber
    userIndex: Foundation.NSNumber
    fabricIndex: Foundation.NSNumber
    sourceNode: Foundation.NSNumber
    dataIndex: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}