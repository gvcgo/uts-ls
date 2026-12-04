import * as ObjectiveC from 'ObjectiveC';
import * as Matter from 'Matter';
import * as Dispatch from 'Dispatch';
import * as Foundation from 'Foundation';

export class MTRAttributeCacheContainer extends ObjectiveC.NSObject{
    /**
     * @paramLabel withEndpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel clientQueue
     * @paramLabel completion
     */
    readAttribute(withEndpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, clientQueue: Dispatch.DispatchQueue, completion: (param0: [[], Error])=> void): void;
    /**
     * @paramLabel withEndpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel clientQueue
     */
    readAttribute(withEndpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, clientQueue: Dispatch.DispatchQueue): [];
    constructor();
}