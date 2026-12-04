import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Matter from 'Matter';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';

export class MTRBaseDevice extends ObjectiveC.NSObject{
    /**
     * @paramLabel with
     * @paramLabel minInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel cacheContainer
     * @paramLabel attributeReportHandler
     * @paramLabel eventReportHandler
     * @paramLabel errorHandler
     * @paramLabel subscriptionEstablished
     * @paramLabel resubscriptionScheduled
     */
    subscribe(_with: Dispatch.DispatchQueue, minInterval: Swift.UInt16, maxInterval: Swift.UInt16, params: Matter.MTRSubscribeParams, cacheContainer: Matter.MTRAttributeCacheContainer, attributeReportHandler: (param0: (any[]))=> void, eventReportHandler: (param0: (any[]))=> void, errorHandler: (param0: (Error))=> void, subscriptionEstablished: (param0: void)=> void, resubscriptionScheduled: (param0: [Error, Foundation.NSNumber])=> void): void;
    /**
     * @paramLabel withEndpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel params
     * @paramLabel clientQueue
     * @paramLabel completion
     */
    readAttribute(withEndpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, params: Matter.MTRReadParams, clientQueue: Dispatch.DispatchQueue, completion: (param0: [[], Error])=> void): void;
    /**
     * @paramLabel withEndpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel params
     * @paramLabel clientQueue
     */
    readAttribute(withEndpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, params: Matter.MTRReadParams, clientQueue: Dispatch.DispatchQueue): [];
    /**
     * @paramLabel withEndpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel value
     * @paramLabel timedWriteTimeout
     * @paramLabel clientQueue
     * @paramLabel completion
     */
    writeAttribute(withEndpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, value: any, timedWriteTimeout: Foundation.NSNumber, clientQueue: Dispatch.DispatchQueue, completion: (param0: [[], Error])=> void): void;
    /**
     * @paramLabel withEndpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel value
     * @paramLabel timedWriteTimeout
     * @paramLabel clientQueue
     */
    writeAttribute(withEndpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, value: any, timedWriteTimeout: Foundation.NSNumber, clientQueue: Dispatch.DispatchQueue): [];
    /**
     * @paramLabel withEndpointId
     * @paramLabel clusterId
     * @paramLabel commandId
     * @paramLabel commandFields
     * @paramLabel timedInvokeTimeout
     * @paramLabel clientQueue
     * @paramLabel completion
     */
    invokeCommand(withEndpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, commandId: Foundation.NSNumber, commandFields: any, timedInvokeTimeout: Foundation.NSNumber, clientQueue: Dispatch.DispatchQueue, completion: (param0: [[], Error])=> void): void;
    /**
     * @paramLabel withEndpointId
     * @paramLabel clusterId
     * @paramLabel commandId
     * @paramLabel commandFields
     * @paramLabel timedInvokeTimeout
     * @paramLabel clientQueue
     */
    invokeCommand(withEndpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, commandId: Foundation.NSNumber, commandFields: any, timedInvokeTimeout: Foundation.NSNumber, clientQueue: Dispatch.DispatchQueue): [];
    /**
     * @paramLabel withEndpointId
     * @paramLabel clusterId
     * @paramLabel attributeId
     * @paramLabel minInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel clientQueue
     * @paramLabel reportHandler
     * @paramLabel subscriptionEstablished
     */
    subscribeAttribute(withEndpointId: Foundation.NSNumber, clusterId: Foundation.NSNumber, attributeId: Foundation.NSNumber, minInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, clientQueue: Dispatch.DispatchQueue, reportHandler: (param0: [[], Error])=> void, subscriptionEstablished: (param0: void)=> void): void;
    /**
     * @paramLabel withClientQueue
     * @paramLabel completion
     */
    deregisterReportHandlers(withClientQueue: Dispatch.DispatchQueue, completion: (param0: void)=> void): void;
    /**
     * @paramLabel withClientQueue
     */
    deregisterReportHandlers(withClientQueue: Dispatch.DispatchQueue): void;
}