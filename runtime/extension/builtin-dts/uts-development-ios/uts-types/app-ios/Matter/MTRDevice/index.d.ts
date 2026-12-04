import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRDevice extends ObjectiveC.NSObject{
    /**
     * @paramLabel nodeID
     * @paramLabel deviceController
     */
    constructor(nodeID: Swift.UInt64, deviceController: Matter.MTRDeviceController);
    state: Matter.MTRDeviceState
    /**
     * @paramLabel _
     * @paramLabel queue
     */
    setDelegate(param1: Matter.MTRDeviceDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * @paramLabel withEndpointID
     * @paramLabel clusterID
     * @paramLabel attributeID
     * @paramLabel params
     */
    readAttribute(withEndpointID: Foundation.NSNumber, clusterID: Foundation.NSNumber, attributeID: Foundation.NSNumber, params: Matter.MTRReadParams): ;
    /**
     * @paramLabel withEndpointID
     * @paramLabel clusterID
     * @paramLabel attributeID
     * @paramLabel value
     * @paramLabel expectedValueInterval
     * @paramLabel timedWriteTimeout
     */
    writeAttribute(withEndpointID: Foundation.NSNumber, clusterID: Foundation.NSNumber, attributeID: Foundation.NSNumber, value: any, expectedValueInterval: Foundation.NSNumber, timedWriteTimeout: Foundation.NSNumber): void;
    /**
     * @paramLabel withEndpointID
     * @paramLabel clusterID
     * @paramLabel commandID
     * @paramLabel commandFields
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel timedInvokeTimeout
     * @paramLabel clientQueue
     * @paramLabel completion
     */
    invokeCommand(withEndpointID: Foundation.NSNumber, clusterID: Foundation.NSNumber, commandID: Foundation.NSNumber, commandFields: any, expectedValues: [], expectedValueInterval: Foundation.NSNumber, timedInvokeTimeout: Foundation.NSNumber, clientQueue: Dispatch.DispatchQueue, completion: (param0: [[], Error])=> void): void;
    /**
     * @paramLabel withEndpointID
     * @paramLabel clusterID
     * @paramLabel commandID
     * @paramLabel commandFields
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel timedInvokeTimeout
     * @paramLabel clientQueue
     */
    invokeCommand(withEndpointID: Foundation.NSNumber, clusterID: Foundation.NSNumber, commandID: Foundation.NSNumber, commandFields: any, expectedValues: [], expectedValueInterval: Foundation.NSNumber, timedInvokeTimeout: Foundation.NSNumber, clientQueue: Dispatch.DispatchQueue): [];
}