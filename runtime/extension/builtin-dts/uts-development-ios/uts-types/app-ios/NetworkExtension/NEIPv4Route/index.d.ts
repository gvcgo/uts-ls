import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * 
 contains settings for an IPv4 route.
 */
export class NEIPv4Route extends ObjectiveC.NSObject{
    /**
     * Initialize the 
 object.
     * @paramLabel destinationAddress
     * @paramLabel subnetMask
     */
    constructor(destinationAddress: Swift.String, subnetMask: Swift.String);
    /**
     * The destination network address of the route.
     */
    destinationAddress: Swift.String
    /**
     * The destination network mask of the route.
     */
    destinationSubnetMask: Swift.String
    /**
     * The address of the next-hop gateway of the route.
     */
    gatewayAddress: Swift.String
    static default(): NetworkExtension.NEIPv4Route;
    /**
     * Initialize the 
 object.
     */
    constructor();
}