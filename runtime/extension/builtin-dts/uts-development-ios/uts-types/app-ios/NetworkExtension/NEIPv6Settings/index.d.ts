import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * 
 contains the Internet Protocol version 6 (IPv6) settings of a IP layer network tunnel.
 */
export class NEIPv6Settings extends ObjectiveC.NSObject{
    /**
     * Initialize the 
 object.
     * @paramLabel addresses
     * @paramLabel networkPrefixLengths
     */
    constructor(addresses: Swift.String[], networkPrefixLengths: Foundation.NSNumber[]);
    /**
     * The IPv6 addresses to assign to the TUN interface.
     */
    addresses: Swift.String[]
    /**
     * The IPv6 network prefix lengths to assign to the TUN interface.
     */
    networkPrefixLengths: Foundation.NSNumber[]
    /**
     * The routes that specify what IPv6 network traffic will be routed to the TUN interface.
     */
    includedRoutes: NetworkExtension.NEIPv6Route[]
    /**
     * The routes that specify what IPv6 network traffic will be routed to the primary physical interface.
     */
    excludedRoutes: NetworkExtension.NEIPv6Route[]
    /**
     * Initialize the 
 object.
     */
    constructor();
}