import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRActionsClusterActionStruct extends ObjectiveC.NSObject{
    actionID: Foundation.NSNumber
    name: Swift.String
    type: Foundation.NSNumber
    endpointListID: Foundation.NSNumber
    supportedCommands: Foundation.NSNumber
    state: Foundation.NSNumber
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}