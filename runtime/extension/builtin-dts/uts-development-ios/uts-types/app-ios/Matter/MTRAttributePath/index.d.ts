import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Foundation from 'Foundation';

export class MTRAttributePath extends ObjectiveC.NSObject{
    endpoint: Foundation.NSNumber
    cluster: Foundation.NSNumber
    attribute: Foundation.NSNumber
    /**
     * @paramLabel endpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     */
    constructor(endpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber);
}