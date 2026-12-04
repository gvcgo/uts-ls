import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRBaseClusterOccupancySensing extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRBaseDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel completionHandler
     */
    readAttributeOccupancy(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeOccupancy(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeOccupancy(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeOccupancy(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeOccupancy(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeOccupancySensorType(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeOccupancySensorType(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeOccupancySensorType(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeOccupancySensorType(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeOccupancySensorType(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeOccupancySensorTypeBitmap(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeOccupancySensorTypeBitmap(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeOccupancySensorTypeBitmap(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeOccupancySensorTypeBitmap(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeOccupancySensorTypeBitmap(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePirOccupiedToUnoccupiedDelay(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePirOccupiedToUnoccupiedDelay(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributePirOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributePirOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributePirOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributePirOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePirOccupiedToUnoccupiedDelay(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePirOccupiedToUnoccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePirOccupiedToUnoccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePirUnoccupiedToOccupiedDelay(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePirUnoccupiedToOccupiedDelay(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributePirUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributePirUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributePirUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributePirUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePirUnoccupiedToOccupiedDelay(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePirUnoccupiedToOccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePirUnoccupiedToOccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePirUnoccupiedToOccupiedThreshold(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePirUnoccupiedToOccupiedThreshold(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributePirUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributePirUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributePirUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributePirUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePirUnoccupiedToOccupiedThreshold(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePirUnoccupiedToOccupiedThreshold(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePirUnoccupiedToOccupiedThreshold(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeUltrasonicOccupiedToUnoccupiedDelay(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeUltrasonicOccupiedToUnoccupiedDelay(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeUltrasonicOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeUltrasonicOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeUltrasonicOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeUltrasonicOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeUltrasonicOccupiedToUnoccupiedDelay(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeUltrasonicOccupiedToUnoccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeUltrasonicOccupiedToUnoccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeUltrasonicUnoccupiedToOccupiedDelay(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeUltrasonicUnoccupiedToOccupiedDelay(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeUltrasonicUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeUltrasonicUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeUltrasonicUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeUltrasonicUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeUltrasonicUnoccupiedToOccupiedDelay(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeUltrasonicUnoccupiedToOccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeUltrasonicUnoccupiedToOccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeUltrasonicUnoccupiedToOccupiedThreshold(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeUltrasonicUnoccupiedToOccupiedThreshold(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeUltrasonicUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeUltrasonicUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeUltrasonicUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeUltrasonicUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeUltrasonicUnoccupiedToOccupiedThreshold(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeUltrasonicUnoccupiedToOccupiedThreshold(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeUltrasonicUnoccupiedToOccupiedThreshold(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePhysicalContactOccupiedToUnoccupiedDelay(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePhysicalContactOccupiedToUnoccupiedDelay(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributePhysicalContactOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributePhysicalContactOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributePhysicalContactOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributePhysicalContactOccupiedToUnoccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePhysicalContactOccupiedToUnoccupiedDelay(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePhysicalContactOccupiedToUnoccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePhysicalContactOccupiedToUnoccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePhysicalContactUnoccupiedToOccupiedDelay(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePhysicalContactUnoccupiedToOccupiedDelay(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributePhysicalContactUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributePhysicalContactUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributePhysicalContactUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributePhysicalContactUnoccupiedToOccupiedDelay(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePhysicalContactUnoccupiedToOccupiedDelay(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePhysicalContactUnoccupiedToOccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePhysicalContactUnoccupiedToOccupiedDelay(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePhysicalContactUnoccupiedToOccupiedThreshold(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePhysicalContactUnoccupiedToOccupiedThreshold(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributePhysicalContactUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributePhysicalContactUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributePhysicalContactUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributePhysicalContactUnoccupiedToOccupiedThreshold(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePhysicalContactUnoccupiedToOccupiedThreshold(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePhysicalContactUnoccupiedToOccupiedThreshold(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePhysicalContactUnoccupiedToOccupiedThreshold(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeGeneratedCommandList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeGeneratedCommandList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeGeneratedCommandList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeGeneratedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeGeneratedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeAcceptedCommandList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeAcceptedCommandList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeAcceptedCommandList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeAcceptedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeAcceptedCommandList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeAttributeList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeAttributeList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeAttributeList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeAttributeList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeAttributeList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeFeatureMap(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeFeatureMap(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeFeatureMap(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeFeatureMap(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeFeatureMap(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeClusterRevision(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeClusterRevision(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeClusterRevision(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeClusterRevision(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeClusterRevision(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
}