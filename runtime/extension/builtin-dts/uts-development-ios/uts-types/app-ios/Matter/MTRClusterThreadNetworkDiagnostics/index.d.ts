import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRClusterThreadNetworkDiagnostics extends Matter.MTRCluster{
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
    resetCounts(_with: Matter.MTRThreadNetworkDiagnosticsClusterResetCountsParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     * @paramLabel expectedValues
     * @paramLabel expectedValueInterval
     */
    resetCounts(_with: Matter.MTRThreadNetworkDiagnosticsClusterResetCountsParams, expectedValues: [], expectedValueInterval: Foundation.NSNumber): void;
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
    readAttributeChannel(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRoutingRole(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNetworkName(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePanId(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeExtendedPanId(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeMeshLocalPrefix(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeOverrunCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeNeighborTableList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRouteTableList(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePartitionId(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeWeighting(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDataVersion(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeStableDataVersion(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLeaderRouterId(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDetachedRoleCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeChildRoleCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRouterRoleCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeLeaderRoleCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeAttachAttemptCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePartitionIdChangeCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeBetterPartitionAttachAttemptCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeParentChangeCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxTotalCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxUnicastCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxBroadcastCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxAckRequestedCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxAckedCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxNoAckRequestedCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxDataCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxDataPollCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxBeaconCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxBeaconRequestCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxOtherCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxRetryCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxDirectMaxRetryExpiryCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxIndirectMaxRetryExpiryCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxErrCcaCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxErrAbortCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeTxErrBusyChannelCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxTotalCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxUnicastCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxBroadcastCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxDataCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxDataPollCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxBeaconCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxBeaconRequestCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxOtherCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxAddressFilteredCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxDestAddrFilteredCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxDuplicatedCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxErrNoFrameCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxErrUnknownNeighborCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxErrInvalidSrcAddrCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxErrSecCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxErrFcsCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeRxErrOtherCount(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveTimestamp(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributePendingTimestamp(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeDelay(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeSecurityPolicy(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeChannelPage0Mask(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeOperationalDatasetComponents(_with: Matter.MTRReadParams): ;
    /**
     * @paramLabel with
     */
    readAttributeActiveNetworkFaultsList(_with: Matter.MTRReadParams): ;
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