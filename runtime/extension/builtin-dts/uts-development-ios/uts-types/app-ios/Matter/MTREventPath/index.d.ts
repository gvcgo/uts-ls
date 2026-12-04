import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTREventPath extends ObjectiveC.NSObject{
    endpoint: Foundation.NSNumber
    cluster: Foundation.NSNumber
    event: Foundation.NSNumber
    /**
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel eventId
     */
    constructor(endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, eventId: Foundation.NSNumber);
}