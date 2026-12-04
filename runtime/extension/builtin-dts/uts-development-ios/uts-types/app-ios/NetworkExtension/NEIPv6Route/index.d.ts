import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * 
 contains settings for an IPv6 route.
 */
export class NEIPv6Route extends ObjectiveC.NSObject{
    /**
     * Initialize the NEIPv6Route
     * @paramLabel destinationAddress
     * @paramLabel networkPrefixLength
     */
    constructor(destinationAddress: Swift.String, networkPrefixLength: Foundation.NSNumber);
    /**
     * The destination network address of the route.
     */
    destinationAddress: Swift.String
    /**
     * The destination network prefix length of the route.
     */
    destinationNetworkPrefixLength: Foundation.NSNumber
    /**
     * The address of the next-hop gateway of the route.
     */
    gatewayAddress: Swift.String
    static default(): NetworkExtension.NEIPv6Route;
    /**
     * Initialize the NEIPv6Route
     */
    constructor();
}