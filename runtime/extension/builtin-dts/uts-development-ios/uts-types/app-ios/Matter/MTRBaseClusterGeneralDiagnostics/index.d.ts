import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRBaseClusterGeneralDiagnostics extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRBaseDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    testEventTrigger(_with: Matter.MTRGeneralDiagnosticsClusterTestEventTriggerParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    testEventTrigger(_with: Matter.MTRGeneralDiagnosticsClusterTestEventTriggerParams): void;
    /**
     * @paramLabel completionHandler
     */
    readAttributeNetworkInterfaces(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeNetworkInterfaces(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeNetworkInterfaces(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeNetworkInterfaces(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeNetworkInterfaces(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeRebootCount(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeRebootCount(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeRebootCount(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeRebootCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeRebootCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeUpTime(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeUpTime(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeUpTime(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeUpTime(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeUpTime(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeTotalOperationalHours(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeTotalOperationalHours(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeTotalOperationalHours(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeTotalOperationalHours(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeTotalOperationalHours(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeBootReasons(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeBootReasons(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeBootReasons(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeBootReasons(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeBootReasons(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeActiveHardwareFaults(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeActiveHardwareFaults(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeActiveHardwareFaults(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeActiveHardwareFaults(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeActiveHardwareFaults(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeActiveRadioFaults(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeActiveRadioFaults(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeActiveRadioFaults(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeActiveRadioFaults(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeActiveRadioFaults(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeActiveNetworkFaults(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeActiveNetworkFaults(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeActiveNetworkFaults(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeActiveNetworkFaults(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeActiveNetworkFaults(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeTestEventTriggersEnabled(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeTestEventTriggersEnabled(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeTestEventTriggersEnabled(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeTestEventTriggersEnabled(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeTestEventTriggersEnabled(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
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