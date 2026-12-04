import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';

export class MTRGroupKeyManagementClusterKeySetReadResponseParams extends ObjectiveC.NSObject{
    groupKeySet: Matter.MTRGroupKeyManagementClusterGroupKeySetStruct
    timedInvokeTimeoutMs: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}