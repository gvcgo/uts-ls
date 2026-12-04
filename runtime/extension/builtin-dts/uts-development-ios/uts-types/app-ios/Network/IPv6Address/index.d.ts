export * from "./Scope"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Network from 'Network';

/**
 * A structure containing an IPv6 address.
 */
export class IPv6Address{
    /**
     * The unspecified address (::).
     */
    static any: Network.IPv6Address
    /**
     * The unspecified broadcast address (::).
     */
    static broadcast: Network.IPv6Address
    /**
     * The device's loopback address (::1).
     */
    static loopback: Network.IPv6Address
    /**
     * The multicast address for all local nodes (ff01::1).
     */
    static nodeLocalNodes: Network.IPv6Address
    /**
     * The multicast address for all link-local nodes (ff02::1).
     */
    static linkLocalNodes: Network.IPv6Address
    /**
     * The multicast address for all link-local routers (ff02::2).
     */
    static linkLocalRouters: Network.IPv6Address
    /**
     * A Boolean indicating whether the address is the unspecified address (::).
     */
    isAny: Swift.Bool
    /**
     * A Boolean indicating whether this address is a loopback address for the local device.
     */
    isLoopback: Swift.Bool
    /**
     * A Boolean indicating whether the address is IPv4-compatible.
     */
    isIPv4Compatabile: Swift.Bool
    /**
     * A Boolean indicating whether the address is an IPv4-mapped address.
     */
    isIPv4Mapped: Swift.Bool
    /**
     * Extracts the IPv4 address contained within the IPv6 address, if the IPv6 address is an IPv4-mapped or IPv4-compatible address.
     */
    asIPv4: Network.IPv4Address
    /**
     * A Boolean indicating whether the address is a 6to4 address.
     */
    is6to4: Swift.Bool
    /**
     * A Boolean indicating whether this address is in a link-local range.
     */
    isLinkLocal: Swift.Bool
    /**
     * A Boolean indicating whether this address is a multicast address.
     */
    isMulticast: Swift.Bool
    /**
     * The IPv6 multicast scope of the address.
     */
    multicastScope: Network.IPv6Address.Scope
    /**
     * Initializes an IPv6 address with data.
     * @paramLabel _
     * @paramLabel _
     */
    constructor(param1: Foundation.Data, param2: Network.NWInterface);
    /**
     * Initializes an IPv6 address with data.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * The IPv6 scoped interface associated with this address.
     */
    interface: Network.NWInterface
    /**
     * The raw data of an IPv6 address.
     */
    rawValue: Foundation.Data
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