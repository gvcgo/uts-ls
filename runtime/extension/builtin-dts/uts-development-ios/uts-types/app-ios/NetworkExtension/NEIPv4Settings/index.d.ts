import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * 
 contains the Internet Protocol version 4 (IPv4) settings of a IP layer network tunnel.
 */
export class NEIPv4Settings extends ObjectiveC.NSObject{
    /**
     * Initialize the NEIPv4Settings object.
     * @paramLabel addresses
     * @paramLabel subnetMasks
     */
    constructor(addresses: Swift.String[], subnetMasks: Swift.String[]);
    /**
     * The IPv4 addresses to assign to the TUN interface.
     */
    addresses: Swift.String[]
    /**
     * The IPv4 network masks to assign to the TUN interface.
     */
    subnetMasks: Swift.String[]
    /**
     * The routes that specify what IPv4 network traffic will be routed to the TUN interface.
     */
    includedRoutes: NetworkExtension.NEIPv4Route[]
    /**
     * The routes that specify what IPv4 network traffic will be routed to the primary physical interface.
     */
    excludedRoutes: NetworkExtension.NEIPv4Route[]
    /**
     * Initialize the NEIPv4Settings object.
     */
    constructor();
}