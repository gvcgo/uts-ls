import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRBaseClusterWiFiNetworkDiagnostics extends Matter.MTRCluster{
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
    resetCounts(_with: Matter.MTRWiFiNetworkDiagnosticsClusterResetCountsParams, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    resetCounts(_with: Matter.MTRWiFiNetworkDiagnosticsClusterResetCountsParams): void;
    /**
     * @paramLabel completionHandler
     */
    resetCounts(completionHandler: (param0: (Error))=> void): void;
    resetCounts(): void;
    /**
     * @paramLabel completionHandler
     */
    readAttributeBssid(completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    readAttributeBssid(): Foundation.Data;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeBssid(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeBssid(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.Data, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeBssid(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.Data;
    /**
     * @paramLabel completionHandler
     */
    readAttributeSecurityType(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeSecurityType(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeSecurityType(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeSecurityType(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeSecurityType(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeWiFiVersion(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeWiFiVersion(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeWiFiVersion(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeWiFiVersion(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeWiFiVersion(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeChannelNumber(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeChannelNumber(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeChannelNumber(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeChannelNumber(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeChannelNumber(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeRssi(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeRssi(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeRssi(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeRssi(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeRssi(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeBeaconLostCount(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeBeaconLostCount(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeBeaconLostCount(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeBeaconLostCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeBeaconLostCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeBeaconRxCount(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeBeaconRxCount(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeBeaconRxCount(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeBeaconRxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeBeaconRxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePacketMulticastRxCount(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePacketMulticastRxCount(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePacketMulticastRxCount(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePacketMulticastRxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePacketMulticastRxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePacketMulticastTxCount(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePacketMulticastTxCount(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePacketMulticastTxCount(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePacketMulticastTxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePacketMulticastTxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePacketUnicastRxCount(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePacketUnicastRxCount(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePacketUnicastRxCount(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePacketUnicastRxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePacketUnicastRxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributePacketUnicastTxCount(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributePacketUnicastTxCount(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributePacketUnicastTxCount(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributePacketUnicastTxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributePacketUnicastTxCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeCurrentMaxRate(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeCurrentMaxRate(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeCurrentMaxRate(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeCurrentMaxRate(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeCurrentMaxRate(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
    /**
     * @paramLabel completionHandler
     */
    readAttributeOverrunCount(completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    readAttributeOverrunCount(): Foundation.NSNumber;
    /**
     * @paramLabel withMinInterval
     * @paramLabel maxInterval
     * @paramLabel params
     * @paramLabel subscriptionEstablished
     * @paramLabel reportHandler
     */
    subscribeAttributeOverrunCount(withMinInterval: Foundation.NSNumber, maxInterval: Foundation.NSNumber, params: Matter.MTRSubscribeParams, subscriptionEstablished: (param0: void)=> void, reportHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    static readAttributeOverrunCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue, completionHandler: (param0: [Foundation.NSNumber, Error])=> void): void;
    /**
     * @paramLabel withAttributeCache
     * @paramLabel endpoint
     * @paramLabel queue
     */
    static readAttributeOverrunCount(withAttributeCache: Matter.MTRAttributeCacheContainer, endpoint: Foundation.NSNumber, queue: Dispatch.DispatchQueue): Foundation.NSNumber;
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