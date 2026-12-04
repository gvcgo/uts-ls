import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * A structure containing an IPv4 address.
 */
export class IPv4Address{
    /**
     * The unspecified address (0.0.0.0).
     */
    static any: Network.IPv4Address
    /**
     * The local broadcast address (255.255.255.255).
     */
    static broadcast: Network.IPv4Address
    /**
     * The device's loopback address (127.0.0.1).
     */
    static loopback: Network.IPv4Address
    /**
     * The multicast group for all hosts on the network segment (224.0.0.1).
     */
    static allHostsGroup: Network.IPv4Address
    /**
     * The multicast group for all routers on the network segment (224.0.0.2).
     */
    static allRoutersGroup: Network.IPv4Address
    /**
     * The multicast group for all IGMPv3 reports (224.0.0.22).
     */
    static allReportsGroup: Network.IPv4Address
    /**
     * The multicast group for multicast DNS (224.0.0.251).
     */
    static mdnsGroup: Network.IPv4Address
    /**
     * A Boolean indicating whether this address is a loopback address for the local device.
     */
    isLoopback: Swift.Bool
    /**
     * A Boolean indicating whether this address is in a link-local range.
     */
    isLinkLocal: Swift.Bool
    /**
     * A Boolean indicating whether this address is a multicast address.
     */
    isMulticast: Swift.Bool
    /**
     * The raw data of an IPv4 address.
     */
    rawValue: Foundation.Data
    /**
     * Initializes an IPv4 address with data.
     * @paramLabel _
     * @paramLabel _
     */
    constructor(param1: Foundation.Data, param2: Network.NWInterface);
    /**
     * Initializes an IPv4 address with data.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * The interface associated with this address.
     */
    interface: Network.NWInterface
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The description of the IP address.
     */
    debugDescription: Swift.String
    hashValue: Swift.Int
}