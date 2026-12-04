import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterEthernetNetworkDiagnostics extends Matter.MTRCluster{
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
    resetCounts(_with: Matter.MTREthernetNetworkDiagnosticsClusterResetCountsParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    resetCounts(_with: Matter.MTREthernetNetworkDiagnosticsClusterResetCountsParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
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
    readAttributePHYRate(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeFullDuplex(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePacketRxCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePacketTxCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxErrCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCollisionCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeOverrunCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeCarrierDetect(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTimeSinceReset(_with: Matter.MTRReadParams): ;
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