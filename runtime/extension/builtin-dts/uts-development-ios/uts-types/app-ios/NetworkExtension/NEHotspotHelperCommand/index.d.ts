import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * A command for the hotspot helper to handle.
 */
export class NEHotspotHelperCommand extends ObjectiveC.NSObject{
    /**
     * The type of the command
     */
    commandType: NetworkExtension.NEHotspotHelperCommandType
    /**
     * The network associated with the command.
     */
    network: NetworkExtension.NEHotspotNetwork
    /**
     * The list of networks associated with the command.
     */
    networkList: NetworkExtension.NEHotspotNetwork[]
    /**
     * Create a response to the command.
     * @paramLabel _
     */
    createResponse(param1: NetworkExtension.NEHotspotHelperResult): NetworkExtension.NEHotspotHelperResponse;
    /**
     * Create a new TCP connection over the network associated with the command.
     * @paramLabel _
     */
    createTCPConnection(param1: NetworkExtension.NWEndpoint): NetworkExtension.NWTCPConnection;
    /**
     * Create a new UDP session over the network associated with the command.
     * @paramLabel _
     */
    createUDPSession(param1: NetworkExtension.NWEndpoint): NetworkExtension.NWUDPSession;
    constructor();
}