import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MTRActionsClusterEndpointListStruct extends ObjectiveC.NSObject{
    endpointListID: Foundation.NSNumber
    name: Swift.String
    type: Foundation.NSNumber
    endpoints: any[]
    constructor();
    /**
     * @paramLabel with
     */
    copy(_with: ObjectiveC.NSZone): any;
}