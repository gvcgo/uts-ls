import * as Swift from 'Swift';
import * as Network from 'Network';
import * as Foundation from 'Foundation';

/**
 * An abstract protocol you use to interact with IP addresses.
 */
export interface IPAddress{
    /**
     * The raw data of an IP address.
     */
    rawValue: Foundation.Data
    /**
     * Initializes an IP address with data.
     * @paramLabel _
     * @paramLabel _
     */
    constructor<IPAddress>(param1: Foundation.Data, param2: Network.NWInterface);
    /**
     * Initializes an IP address with data.
     * @paramLabel _
     */
    constructor<IPAddress>(param1: Swift.String);
    /**
     * The interface associated with this address, such as the IPv6 scoped interface.
     */
    interface: Network.NWInterface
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
}