import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * A descriptor for a group you use to join an IP multicast group on a local network.
 */
export class NWMulticastGroup{
    /**
     * The set of IP multicast group addresses that the connection group joins.
     */
    members: Network.NWEndpoint[]
    /**
     * An optional address endpoint you provide to filter received multicast packets.
     */
    sourceFilter: Network.NWEndpoint
    /**
     * A Boolean that specifies whether the connection group rejects unicast traffic.
     */
    isUnicastDisabled: Swift.Bool
    /**
     * Initializes a multicast group with a set of multicast addresses.
     * @paramLabel for
     * @paramLabel from
     * @paramLabel disableUnicast
     */
    constructor(_for: Network.NWEndpoint[], from: Network.NWEndpoint, disableUnicast: Swift.Bool);
}