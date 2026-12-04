import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRBaseClusterThermostatUserInterfaceConfiguration extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRBaseDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel completionHandler
     */
    readAttributeTemperatureDisplayMode(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeTemperatureDisplayMode(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeTemperatureDisplayMode(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeTemperatureDisplayMode(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeTemperatureDisplayMode(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeTemperatureDisplayMode(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeTemperatureDisplayMode(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeTemperatureDisplayMode(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeTemperatureDisplayMode(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeKeypadLockout(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeKeypadLockout(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeKeypadLockout(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeKeypadLockout(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeKeypadLockout(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeKeypadLockout(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeKeypadLockout(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeKeypadLockout(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeKeypadLockout(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeScheduleProgrammingVisibility(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeScheduleProgrammingVisibility(): Foundation.NSNumber;
    /**
     * @paramLabel withValue
     * @paramLabel completionHandler
     */
    writeAttributeScheduleProgrammingVisibility(withValue: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     */
    writeAttributeScheduleProgrammingVisibility(withValue: Foundation.NSNumber): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     * @paramLabel completionHandler
     */
    writeAttributeScheduleProgrammingVisibility(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withValue
     * @paramLabel params
     */
    writeAttributeScheduleProgrammingVisibility(withValue: Foundation.NSNumber, params: Matter.MTRWriteParams): void;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeScheduleProgrammingVisibility(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeScheduleProgrammingVisibility(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeScheduleProgrammingVisibility(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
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