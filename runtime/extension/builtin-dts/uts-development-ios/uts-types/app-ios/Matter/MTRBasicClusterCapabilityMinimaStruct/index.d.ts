import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRBasicClusterCapabilityMinimaStruct extends ObjectiveC.NSObject{
    caseSessionsPerFabric: Foundation.NSNumber
    subscriptionsPerFabric: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}