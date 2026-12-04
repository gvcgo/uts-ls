import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRBaseClusterMediaPlayback extends Matter.MTRCluster{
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
    play(_with: Matter.MTRMediaPlaybackClusterPlayParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    play(_with: Matter.MTRMediaPlaybackClusterPlayParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel completionHandler
     */
    play(completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    play(): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    pause(_with: Matter.MTRMediaPlaybackClusterPauseParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    pause(_with: Matter.MTRMediaPlaybackClusterPauseParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel completionHandler
     */
    pause(completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    pause(): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    stop(_with: Matter.MTRMediaPlaybackClusterStopPlaybackParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    stop(_with: Matter.MTRMediaPlaybackClusterStopPlaybackParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel completionHandler
     */
    stop(completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    stop(): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    startOver(_with: Matter.MTRMediaPlaybackClusterStartOverParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    startOver(_with: Matter.MTRMediaPlaybackClusterStartOverParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel completionHandler
     */
    startOver(completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    startOver(): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    previous(_with: Matter.MTRMediaPlaybackClusterPreviousParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    previous(_with: Matter.MTRMediaPlaybackClusterPreviousParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel completionHandler
     */
    previous(completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    previous(): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    next(_with: Matter.MTRMediaPlaybackClusterNextParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    next(_with: Matter.MTRMediaPlaybackClusterNextParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel completionHandler
     */
    next(completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    next(): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    rewind(_with: Matter.MTRMediaPlaybackClusterRewindParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    rewind(_with: Matter.MTRMediaPlaybackClusterRewindParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel completionHandler
     */
    rewind(completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    rewind(): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    fastForward(_with: Matter.MTRMediaPlaybackClusterFastForwardParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    fastForward(_with: Matter.MTRMediaPlaybackClusterFastForwardParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel completionHandler
     */
    fastForward(completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    fastForward(): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    skipForward(_with: Matter.MTRMediaPlaybackClusterSkipForwardParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    skipForward(_with: Matter.MTRMediaPlaybackClusterSkipForwardParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    skipBackward(_with: Matter.MTRMediaPlaybackClusterSkipBackwardParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    skipBackward(_with: Matter.MTRMediaPlaybackClusterSkipBackwardParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel with
     * @paramLabel completionHandler
     */
    seek(_with: Matter.MTRMediaPlaybackClusterSeekParams, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackResponseParams, Error])=> void): void;
    /**
     * @paramLabel with
     */
    seek(_with: Matter.MTRMediaPlaybackClusterSeekParams): Matter.MTRMediaPlaybackClusterPlaybackResponseParams;
    /**
     * @paramLabel completionHandler
     */
    readAttributeCurrentState(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeCurrentState(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeCurrentState(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeCurrentState(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeCurrentState(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeStartTime(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeStartTime(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeStartTime(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeStartTime(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeStartTime(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeDuration(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeDuration(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeDuration(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeDuration(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeDuration(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeSampledPosition(completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackPosition, Error])=> void): void;
    readAttributeSampledPosition(): Matter.MTRMediaPlaybackClusterPlaybackPosition;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeSampledPosition(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackPosition, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeSampledPosition(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Matter.MTRMediaPlaybackClusterPlaybackPosition, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeSampledPosition(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Matter.MTRMediaPlaybackClusterPlaybackPosition;
    /**
     * @paramLabel completionHandler
     */
    readAttributePlaybackSpeed(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePlaybackSpeed(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePlaybackSpeed(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePlaybackSpeed(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePlaybackSpeed(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeSeekRangeEnd(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeSeekRangeEnd(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeSeekRangeEnd(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeSeekRangeEnd(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeSeekRangeEnd(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeSeekRangeStart(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeSeekRangeStart(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeSeekRangeStart(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeSeekRangeStart(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeSeekRangeStart(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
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