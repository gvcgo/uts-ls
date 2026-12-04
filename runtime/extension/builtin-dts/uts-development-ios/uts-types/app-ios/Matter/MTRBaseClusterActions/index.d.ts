import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRBaseClusterActions extends Matter.MTRCluster{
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
    instantAction(_with: Matter.MTRActionsClusterInstantActionParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    instantAction(_with: Matter.MTRActionsClusterInstantActionParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    instantActionWithTransition(_with: Matter.MTRActionsClusterInstantActionWithTransitionParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    instantActionWithTransition(_with: Matter.MTRActionsClusterInstantActionWithTransitionParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    startAction(_with: Matter.MTRActionsClusterStartActionParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    startAction(_with: Matter.MTRActionsClusterStartActionParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    startActionWithDuration(_with: Matter.MTRActionsClusterStartActionWithDurationParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    startActionWithDuration(_with: Matter.MTRActionsClusterStartActionWithDurationParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    stopAction(_with: Matter.MTRActionsClusterStopActionParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    stopAction(_with: Matter.MTRActionsClusterStopActionParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    pauseAction(_with: Matter.MTRActionsClusterPauseActionParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    pauseAction(_with: Matter.MTRActionsClusterPauseActionParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    pauseActionWithDuration(_with: Matter.MTRActionsClusterPauseActionWithDurationParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    pauseActionWithDuration(_with: Matter.MTRActionsClusterPauseActionWithDurationParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    resumeAction(_with: Matter.MTRActionsClusterResumeActionParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    resumeAction(_with: Matter.MTRActionsClusterResumeActionParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    enableAction(_with: Matter.MTRActionsClusterEnableActionParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    enableAction(_with: Matter.MTRActionsClusterEnableActionParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    enableActionWithDuration(_with: Matter.MTRActionsClusterEnableActionWithDurationParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    enableActionWithDuration(_with: Matter.MTRActionsClusterEnableActionWithDurationParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    disableAction(_with: Matter.MTRActionsClusterDisableActionParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    disableAction(_with: Matter.MTRActionsClusterDisableActionParams): void;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    disableActionWithDuration(_with: Matter.MTRActionsClusterDisableActionWithDurationParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    disableActionWithDuration(_with: Matter.MTRActionsClusterDisableActionWithDurationParams): void;
    /**
     * @paramLabel completionHandler
     */
    readAttributeActionList(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeActionList(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeActionList(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeActionList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeActionList(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeEndpointLists(completionHandler: (param0: [any[], Error])=> void): void;
    readAttributeEndpointLists(): any[];
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeEndpointLists(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeEndpointLists(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [any[], Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeEndpointLists(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): any[];
    /**
     * @paramLabel completionHandler
     */
    readAttributeSetupURL(completionHandler: (param0: [Swift.String, Error])=> void): void;
    readAttributeSetupURL(): Swift.String;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeSetupURL(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeSetupURL(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Swift.String, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeSetupURL(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Swift.String;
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