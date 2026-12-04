import * as Swift from 'Swift';
import * as SystemConfiguration from 'SystemConfiguration';

/**
 * Flags that indicate the reachability of a network node name or address, including whether a connection is required, and whether some user intervention might be required when establishing a connection.
 */
export class SCNetworkReachabilityFlags{
    /**
     * Creates a network reachability flags structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * The specified node name or address can be reached via a transient connection, such as PPP.
     */
    static transientConnection: SystemConfiguration.SCNetworkReachabilityFlags
    /**
     * The specified node name or address can be reached using the current network configuration.
     */
    static reachable: SystemConfiguration.SCNetworkReachabilityFlags
    /**
     * The specified node name or address can be reached using the current network configuration, but a connection must first be established. If this flag is set, the 
 flag, 
 flag, or 
 flag is also typically set to indicate the type of connection required. If the user must manually make the connection, the 
 flag is also set.
     */
    static connectionRequired: SystemConfiguration.SCNetworkReachabilityFlags
    /**
     * The specified node name or address can be reached using the current network configuration, but a connection must first be established. Any traffic directed to the specified name or address will initiate the connection.
     */
    static connectionOnTraffic: SystemConfiguration.SCNetworkReachabilityFlags
    /**
     * The specified node name or address can be reached using the current network configuration, but a connection must first be established.
     */
    static interventionRequired: SystemConfiguration.SCNetworkReachabilityFlags
    /**
     * The specified node name or address can be reached using the current network configuration, but a connection must first be established.
     */
    static connectionOnDemand: SystemConfiguration.SCNetworkReachabilityFlags
    /**
     * The specified node name or address is one that is associated with a network interface on the current system.
     */
    static isLocalAddress: SystemConfiguration.SCNetworkReachabilityFlags
    /**
     * Network traffic to the specified node name or address will not go through a gateway, but is routed directly to one of the interfaces in the system.
     */
    static isDirect: SystemConfiguration.SCNetworkReachabilityFlags
    /**
     * The specified node name or address can be reached via a cellular connection, such as EDGE or GPRS.
     */
    static isWWAN: SystemConfiguration.SCNetworkReachabilityFlags
    /**
     * The specified node name or address can be reached using the current network configuration, but a connection must first be established. Any traffic directed to the specified name or address will initiate the connection. This flag is a synonym for 
.
     */
    static connectionAutomatic: SystemConfiguration.SCNetworkReachabilityFlags
}