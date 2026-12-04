import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterWiFiNetworkDiagnostics extends Matter.MTRCluster{
    /**
     * @paramLabel device
     * @paramLabel endpoint
     * @paramLabel queue
     */
    constructor(device: Matter.MTRDevice, endpoint: Swift.UInt16, queue: Dispatch.DispatchQueue);
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    resetCounts(_with: Matter.MTRWiFiNetworkDiagnosticsClusterResetCountsParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    resetCounts(_with: Matter.MTRWiFiNetworkDiagnosticsClusterResetCountsParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     * @paramLabel completionHandler
     */
    resetCounts(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withExpectedValues
     * @paramLabel expectedValueInterval
     */
    resetCounts(withExpectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
    /**
     * @paramLabel with
     */
    readAttributeBssid(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSecurityType(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWiFiVersion(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeChannelNumber(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRssi(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBeaconLostCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBeaconRxCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePacketMulticastRxCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePacketMulticastTxCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePacketUnicastRxCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePacketUnicastTxCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCurrentMaxRate(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeOverrunCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeGeneratedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAcceptedCommandList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAttributeList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeFeatureMap(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeClusterRevision(_with: Matter.MTRReadParams): ;
}