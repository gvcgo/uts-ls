import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Network from 'Network';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An abstract base class shared by NEAppProxyTCPFlow and NEAppProxyUDPFlow.
 */
export class NEAppProxyFlow extends ObjectiveC.NSObject{
    /**
     * Opens the flow, indicating to the system that the caller is ready to start receiving and sending data.
     * @paramLabel withLocalEndpoint
     * @paramLabel completionHandler
     */
    open(withLocalEndpoint: NetworkExtension.NWHostEndpoint, completionHandler: (param0: (Error))=> void): void;
    /**
     * Opens the flow, indicating to the system that the caller is ready to start receiving and sending data.
     * @paramLabel withLocalEndpoint
     */
    open(withLocalEndpoint: NetworkExtension.NWHostEndpoint): void;
    /**
     * Close the flow for further read operations.
     * @paramLabel _
     */
    closeReadWithError(param1: Error): void;
    /**
     * Close the flow for further write operations.
     * @paramLabel _
     */
    closeWriteWithError(param1: Error): void;
    /**
     * An 
 object containing information about the source app of the flow.
     */
    metaData: NetworkExtension.NEFlowMetaData
    networkInterface: Network.OS_nw_interface
    remoteHostname: Swift.String
    isBound: Swift.Bool
    constructor();
}