import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRCommandPath extends ObjectiveC.NSObject{
    endpoint: Foundation.NSNumber
    cluster: Foundation.NSNumber
    command: Foundation.NSNumber
    /**
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel commandId
     */
    constructor(endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, commandId: Foundation.NSNumber);
}