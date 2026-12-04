import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The hotspot helper’s response to a command.
 */
export class NEHotspotHelperResponse extends ObjectiveC.NSObject{
    /**
     * Set the network that conveys the confidence level.
     * @paramLabel _
     */
    setNetwork(param1: NetworkExtension.NEHotspotNetwork): void;
    /**
     * Set the list of handled networks.
     * @paramLabel _
     */
    setNetworkList(param1: NetworkExtension.NEHotspotNetwork[]): void;
    /**
     * Deliver the response to the system.
     */
    deliver(): void;
    constructor();
}