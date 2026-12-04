export * from "./UnsatisfiedReason"
export * from "./Status"

import * as Network from 'Network';
import * as Swift from 'Swift';

/**
 * An object that contains information about the properties of the network that a connection uses, or that are available to your app.
 */
export class NWPath{
    /**
     * The description of the network path.
     */
    debugDescription: Swift.String
    /**
     * A status indicating whether a path can be used by connections.
     */
    status: Network.NWPath.Status
    unsatisfiedReason: Network.NWPath.UnsatisfiedReason
    /**
     * A list of all interfaces available to the path, in order of preference.
     */
    availableInterfaces: Network.NWInterface[]
    /**
     * A Boolean indicating whether the path uses an interface that is considered expensive, such as Cellular or a Personal Hotspot.
     */
    isExpensive: Swift.Bool
    /**
     * A Boolean indicating whether the path uses an interface in Low Data Mode.
     */
    isConstrained: Swift.Bool
    /**
     * A Boolean indicating whether the path can route IPv4 traffic.
     */
    supportsIPv4: Swift.Bool
    /**
     * A Boolean indicating whether the path can route IPv6 traffic.
     */
    supportsIPv6: Swift.Bool
    /**
     * A Boolean indicating whether the path has a DNS server configured.
     */
    supportsDNS: Swift.Bool
    /**
     * A list of gateways configured on the interfaces available to a path.
     */
    gateways: Network.NWEndpoint[]
    /**
     * The local endpoint in use by a connection's network path.
     */
    localEndpoint: Network.NWEndpoint
    /**
     * The remote endpoint in use by a connection's network path.
     */
    remoteEndpoint: Network.NWEndpoint
    /**
     * Checks if connections using the path may send traffic over a specific interface type.
     * @paramLabel _
     */
    usesInterfaceType(param1: Network.NWInterface.InterfaceType): Swift.Bool;
}