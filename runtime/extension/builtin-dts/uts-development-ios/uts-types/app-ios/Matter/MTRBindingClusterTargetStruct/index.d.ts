import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRBindingClusterTargetStruct extends ObjectiveC.NSObject{
    node: Foundation.NSNumber
    group: Foundation.NSNumber
    endpoint: Foundation.NSNumber
    cluster: Foundation.NSNumber
    fabricIndex: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}