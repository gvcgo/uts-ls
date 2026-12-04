import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRGroupKeyManagementClusterGroupKeySetStruct extends ObjectiveC.NSObject{
    groupKeySetID: Foundation.NSNumber
    groupKeySecurityPolicy: Foundation.NSNumber
    epochKey0: Foundation.Data
    epochStartTime0: Foundation.NSNumber
    epochKey1: Foundation.Data
    epochStartTime1: Foundation.NSNumber
    epochKey2: Foundation.Data
    epochStartTime2: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}